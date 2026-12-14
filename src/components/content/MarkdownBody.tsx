import React, { useMemo } from 'react';
import CodeSnippetBlock from '../CodeSnippetBlock';
import { slugifyHeading } from '../../lib/content/markdown';

interface MarkdownBodyProps {
  body: string;
  className?: string;
}

type Block =
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'code'; language: string; code: string };

function isBlockStart(line: string): boolean {
  return (
    /^#{2,3}\s+/.test(line) ||
    /^```/.test(line) ||
    /^[-*]\s+/.test(line) ||
    /^\d+\.\s+/.test(line) ||
    /^>\s?/.test(line)
  );
}

/**
 * Small, safe Markdown block parser used until the full renderer lands in M2.
 * It intentionally renders React elements only (never raw HTML).
 */
function parseBlocks(body: string): Block[] {
  const lines = body.replace(/\r\n/g, '\n').split('\n');
  const blocks: Block[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const language = trimmed.slice(3).trim() || 'text';
      const code: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith('```')) {
        code.push(lines[index]);
        index += 1;
      }
      index += 1;
      blocks.push({ type: 'code', language, code: code.join('\n') });
      continue;
    }

    const heading = /^(#{2,3})\s+(.+)$/.exec(trimmed);
    if (heading) {
      blocks.push({
        type: 'heading',
        level: heading[1].length as 2 | 3,
        text: heading[2].trim(),
      });
      index += 1;
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (index < lines.length && /^[-*]\s+/.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^[-*]\s+/, ''));
        index += 1;
      }
      blocks.push({ type: 'list', ordered: false, items });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\.\s+/.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^\d+\.\s+/, ''));
        index += 1;
      }
      blocks.push({ type: 'list', ordered: true, items });
      continue;
    }

    if (/^>\s?/.test(trimmed)) {
      const quote: string[] = [];
      while (index < lines.length && /^>\s?/.test(lines[index].trim())) {
        quote.push(lines[index].trim().replace(/^>\s?/, ''));
        index += 1;
      }
      blocks.push({ type: 'quote', text: quote.join(' ') });
      continue;
    }

    const paragraph: string[] = [trimmed];
    index += 1;
    while (
      index < lines.length &&
      lines[index].trim() &&
      !isBlockStart(lines[index].trim())
    ) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push({ type: 'paragraph', text: paragraph.join(' ') });
  }

  return blocks;
}

function renderInline(text: string): React.ReactNode[] {
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(pattern).filter((part) => part !== '');
  const nodes: React.ReactNode[] = [];

  parts.forEach((part, position) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      nodes.push(
        <strong key={position} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>,
      );
      return;
    }

    if (part.startsWith('`') && part.endsWith('`')) {
      nodes.push(
        <code
          key={position}
          className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] text-slate-800"
        >
          {part.slice(1, -1)}
        </code>,
      );
      return;
    }

    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const [, label, href] = link;
      const safeHref = /^(https?:\/\/|\/)/.test(href) ? href : undefined;
      nodes.push(
        safeHref ? (
          <a
            key={position}
            href={safeHref}
            className="font-medium text-teal-700 underline decoration-teal-300 underline-offset-2 hover:text-teal-800"
            {...(safeHref.startsWith('http')
              ? { target: '_blank', rel: 'noreferrer noopener' }
              : {})}
          >
            {label}
          </a>
        ) : (
          <span key={position}>{label}</span>
        ),
      );
      return;
    }

    nodes.push(<React.Fragment key={position}>{part}</React.Fragment>);
  });

  return nodes;
}

export default function MarkdownBody({ body, className = '' }: MarkdownBodyProps) {
  const blocks = useMemo(() => parseBlocks(body), [body]);

  return (
    <div className={`max-w-none ${className}`}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading': {
            const id = slugifyHeading(block.text);
            if (block.level === 2) {
              return (
                <h2
                  key={index}
                  id={id}
                  className="mt-10 scroll-mt-24 font-display text-2xl font-bold tracking-tight text-slate-950 first:mt-0"
                >
                  {renderInline(block.text)}
                </h2>
              );
            }
            return (
              <h3
                key={index}
                id={id}
                className="mt-8 scroll-mt-24 font-display text-lg font-bold tracking-tight text-slate-900"
              >
                {renderInline(block.text)}
              </h3>
            );
          }

          case 'paragraph':
            return (
              <p key={index} className="mt-4 text-[15px] leading-7 text-slate-700">
                {renderInline(block.text)}
              </p>
            );

          case 'list': {
            const listClass =
              'mt-4 space-y-2 pl-5 text-[15px] leading-7 text-slate-700 marker:text-teal-500';
            return block.ordered ? (
              <ol key={index} className={`${listClass} list-decimal`}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="pl-1">
                    {renderInline(item)}
                  </li>
                ))}
              </ol>
            ) : (
              <ul key={index} className={`${listClass} list-disc`}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="pl-1">
                    {renderInline(item)}
                  </li>
                ))}
              </ul>
            );
          }

          case 'quote':
            return (
              <blockquote
                key={index}
                className="mt-6 rounded-r-2xl border-l-4 border-teal-500 bg-teal-50/60 px-5 py-4 text-[15px] italic leading-7 text-slate-700"
              >
                {renderInline(block.text)}
              </blockquote>
            );

          case 'code':
            return (
              <div key={index} className="mt-5">
                <CodeSnippetBlock
                  code={block.code}
                  language={block.language}
                  showLineNumbers
                />
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
