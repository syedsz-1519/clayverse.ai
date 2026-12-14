import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Info, Lightbulb, Sparkles } from 'lucide-react';
import { slugifyHeading } from '../../lib/content/markdown';
import CodeBlock, { CodeBlockGroup } from './CodeBlock';

interface MarkdownBodyProps {
  body: string;
  className?: string;
}

type CalloutVariant = 'note' | 'tip' | 'warning' | 'important';
type Alignment = 'left' | 'center' | 'right';

interface ListItem {
  text: string;
  task: boolean;
  checked: boolean;
}

type Block =
  | { type: 'heading'; level: 2 | 3 | 4; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered: boolean; items: ListItem[] }
  | { type: 'quote'; text: string }
  | { type: 'callout'; variant: CalloutVariant; text: string }
  | { type: 'code'; language: string; code: string; title?: string }
  | {
      type: 'codeGroup';
      blocks: Array<{ id: string; language: string; code: string; title?: string }>;
    }
  | { type: 'table'; headers: string[]; aligns: Alignment[]; rows: string[][] }
  | { type: 'image'; alt: string; src: string }
  | { type: 'hr' };

const CALLOUT_PATTERN = /^\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\]\s*(.*)$/i;
const CALLOUTS: Record<
  CalloutVariant,
  { icon: typeof Info; label: string; surface: string; iconClass: string }
> = {
  note: {
    icon: Info,
    label: 'Note',
    surface: 'border-sky-200 bg-sky-50/80 text-sky-950',
    iconClass: 'text-sky-600',
  },
  tip: {
    icon: Lightbulb,
    label: 'Tip',
    surface: 'border-emerald-200 bg-emerald-50/80 text-emerald-950',
    iconClass: 'text-emerald-600',
  },
  warning: {
    icon: AlertTriangle,
    label: 'Watch out',
    surface: 'border-amber-200 bg-amber-50/80 text-amber-950',
    iconClass: 'text-amber-600',
  },
  important: {
    icon: Sparkles,
    label: 'Important',
    surface: 'border-violet-200 bg-violet-50/80 text-violet-950',
    iconClass: 'text-violet-600',
  },
};

const ALIGN_CLASS: Record<Alignment, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

function parseFenceInfo(info: string): { language: string; title?: string } {
  const language = info.trim().split(/\s+/)[0] || 'text';
  const title = /title=(?:"([^"]*)"|'([^']*)')/.exec(info);
  return { language, title: title?.[1] ?? title?.[2] };
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function tableAlign(cell: string): Alignment {
  const starts = cell.startsWith(':');
  const ends = cell.endsWith(':');
  if (starts && ends) return 'center';
  if (ends) return 'right';
  return 'left';
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes('|')) return false;
  const cells = splitRow(trimmed);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function isBlockStart(line: string, next?: string): boolean {
  const trimmed = line.trim();
  return (
    /^#{2,4}\s+/.test(trimmed) ||
    trimmed.startsWith('```') ||
    trimmed.startsWith(':::') ||
    /^>\s?/.test(trimmed) ||
    /^[-*+]\s+/.test(trimmed) ||
    /^\d+\.\s+/.test(trimmed) ||
    /^([-*_]\s*){3,}$/.test(trimmed) ||
    /^!\[[^\]]*\]\([^)]+\)$/.test(trimmed) ||
    (trimmed.includes('|') && next !== undefined && isTableSeparator(next))
  );
}

function parseCodeGroup(
  lines: string[],
  startIndex: number,
): { blocks: Block & { type: 'codeGroup' }; nextIndex: number } | null {
  const inner: string[] = [];
  let index = startIndex + 1;

  while (index < lines.length && lines[index].trim() !== ':::') {
    inner.push(lines[index]);
    index += 1;
  }
  index += 1;

  const blocks: Array<{ id: string; language: string; code: string; title?: string }> = [];
  let cursor = 0;
  while (cursor < inner.length) {
    const line = inner[cursor];
    if (!line.trim().startsWith('```')) {
      cursor += 1;
      continue;
    }

    const info = parseFenceInfo(line.trim().slice(3));
    const code: string[] = [];
    cursor += 1;
    while (cursor < inner.length && !inner[cursor].trim().startsWith('```')) {
      code.push(inner[cursor]);
      cursor += 1;
    }
    cursor += 1;

    if (code.length > 0) {
      blocks.push({ id: `block-${blocks.length}`, ...info, code: code.join('\n') });
    }
  }

  if (blocks.length === 0) return null;
  return { blocks: { type: 'codeGroup', blocks }, nextIndex: index };
}

function parseBlocks(body: string): Block[] {
  const lines = body.replace(/\r\n?/g, '\n').split('\n');
  const blocks: Block[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    if (/^:::\s*code-group\b/.test(trimmed)) {
      const group = parseCodeGroup(lines, index);
      if (group) {
        blocks.push(group.blocks);
        index = group.nextIndex;
        continue;
      }
    }

    if (trimmed.startsWith('```')) {
      const info = parseFenceInfo(trimmed.slice(3));
      const code: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith('```')) {
        code.push(lines[index]);
        index += 1;
      }
      index += 1;
      blocks.push({ type: 'code', language: info.language, code: code.join('\n'), title: info.title });
      continue;
    }

    const heading = /^(#{2,4})\s+(.+)$/.exec(trimmed);
    if (heading) {
      blocks.push({
        type: 'heading',
        level: heading[1].length as 2 | 3 | 4,
        text: heading[2].trim(),
      });
      index += 1;
      continue;
    }

    if (/^([-*_]\s*){3,}$/.test(trimmed)) {
      blocks.push({ type: 'hr' });
      index += 1;
      continue;
    }

    if (trimmed.includes('|') && index + 1 < lines.length && isTableSeparator(lines[index + 1])) {
      const headers = splitRow(trimmed);
      const aligns = splitRow(lines[index + 1].trim()).map(tableAlign);
      const rows: string[][] = [];
      index += 2;

      while (index < lines.length && lines[index].trim() && lines[index].includes('|')) {
        rows.push(splitRow(lines[index].trim()));
        index += 1;
      }

      blocks.push({ type: 'table', headers, aligns, rows });
      continue;
    }

    if (/^>\s?/.test(trimmed)) {
      const quoteLines: string[] = [];
      while (index < lines.length && /^>\s?/.test(lines[index].trim())) {
        quoteLines.push(lines[index].trim().replace(/^>\s?/, ''));
        index += 1;
      }

      const first = quoteLines[0] ?? '';
      const callout = CALLOUT_PATTERN.exec(first);
      if (callout) {
        const rawVariant = callout[1].toLowerCase();
        const variant: CalloutVariant =
          rawVariant === 'caution' ? 'warning' : (rawVariant as CalloutVariant);
        const text = [callout[2], ...quoteLines.slice(1)].join('\n').trim();
        blocks.push({ type: 'callout', variant, text });
      } else {
        blocks.push({ type: 'quote', text: quoteLines.join(' ') });
      }
      continue;
    }

    if (/^[-*+]\s+/.test(trimmed) || /^\d+\.\s+/.test(trimmed)) {
      const ordered = /^\d+\.\s+/.test(trimmed);
      const items: ListItem[] = [];

      while (index < lines.length) {
        const listLine = lines[index].trim();
        const match = ordered ? /^\d+\.\s+(.*)$/.exec(listLine) : /^[-*+]\s+(.*)$/.exec(listLine);
        if (!match) break;

        const task = /^\[([ xX])\]\s*(.*)$/.exec(match[1]);
        items.push({
          text: task ? task[2] : match[1],
          task: Boolean(task),
          checked: task ? task[1].toLowerCase() === 'x' : false,
        });
        index += 1;
      }

      blocks.push({ type: 'list', ordered, items });
      continue;
    }

    const image = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/.exec(trimmed);
    if (image) {
      blocks.push({ type: 'image', alt: image[1], src: image[2] });
      index += 1;
      continue;
    }

    const paragraph: string[] = [trimmed];
    index += 1;
    while (
      index < lines.length &&
      lines[index].trim() &&
      !isBlockStart(lines[index], lines[index + 1])
    ) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push({ type: 'paragraph', text: paragraph.join(' ') });
  }

  return blocks;
}

function safeHref(href: string): string | undefined {
  return /^(https?:\/\/|mailto:|\/)/.test(href) ? href : undefined;
}

function safeImageSrc(src: string): string | undefined {
  return /^(https?:\/\/|\/)/.test(src) ? src : undefined;
}

const INLINE_PATTERN =
  /(!\[[^\]]*\]\([^)]+\)|\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|__[^_]+__|~~[^~]+~~|`[^`]+`|\*[^*\n]+\*)/g;

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(INLINE_PATTERN).filter((part) => part !== '');

  return parts.map((part, position) => {
    if (part.startsWith('![')) {
      const image = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(part);
      if (image) {
        const src = safeImageSrc(image[2]);
        if (src) {
          return (
            <img
              key={position}
              src={src}
              alt={image[1]}
              loading="lazy"
              decoding="async"
              className="my-4 max-h-80 w-full rounded-2xl border border-slate-200 object-cover"
            />
          );
        }
      }
      return <React.Fragment key={position}>{part}</React.Fragment>;
    }

    if (part.startsWith('[')) {
      const link = /^\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)$/.exec(part);
      if (link) {
        const [, label, href] = link;
        const safe = safeHref(href);
        if (!safe) return <React.Fragment key={position}>{label}</React.Fragment>;

        if (safe.startsWith('/')) {
          return (
            <Link
              key={position}
              to={safe}
              className="font-medium text-teal-700 underline decoration-teal-300 underline-offset-2 hover:text-teal-800"
            >
              {label}
            </Link>
          );
        }

        return (
          <a
            key={position}
            href={safe}
            className="font-medium text-teal-700 underline decoration-teal-300 underline-offset-2 hover:text-teal-800"
            {...(safe.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
          >
            {label}
          </a>
        );
      }
      return <React.Fragment key={position}>{part}</React.Fragment>;
    }

    if (part.startsWith('**') || part.startsWith('__')) {
      return (
        <strong key={position} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith('~~')) {
      return (
        <del key={position} className="text-slate-500">
          {part.slice(2, -2)}
        </del>
      );
    }

    if (part.startsWith('`')) {
      return (
        <code
          key={position}
          className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] text-slate-800"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith('*')) {
      return (
        <em key={position} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }

    return <React.Fragment key={position}>{part}</React.Fragment>;
  });
}

function headingId(text: string): string {
  return slugifyHeading(text.replace(/[*_`~]/g, ''));
}

function renderProse(text: string): React.ReactNode {
  return text
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph, index) => (
      <p key={index} className={index === 0 ? '' : 'mt-3'}>
        {renderInline(paragraph.replace(/\n/g, ' '))}
      </p>
    ));
}

export default function MarkdownBody({ body, className = '' }: MarkdownBodyProps) {
  const blocks = useMemo(() => parseBlocks(body), [body]);

  return (
    <div className={`max-w-none ${className}`}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading': {
            const id = headingId(block.text);
            if (block.level === 2) {
              return (
                <h2
                  key={index}
                  id={id}
                  className="mt-10 scroll-mt-24 border-b border-slate-100 pb-2 font-display text-2xl font-bold tracking-tight text-slate-950 first:mt-0"
                >
                  {renderInline(block.text)}
                </h2>
              );
            }
            if (block.level === 3) {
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
            return (
              <h4
                key={index}
                id={id}
                className="mt-6 scroll-mt-24 text-sm font-bold uppercase tracking-wide text-slate-700"
              >
                {renderInline(block.text)}
              </h4>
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

            if (block.items.some((item) => item.task)) {
              return (
                <ul key={index} className="mt-4 space-y-2 text-[15px] leading-7 text-slate-700">
                  {block.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={item.checked}
                        readOnly
                        disabled
                        className="mt-1.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-teal-600"
                      />
                      <span className={item.checked ? 'text-slate-500' : ''}>
                        {renderInline(item.text)}
                      </span>
                    </li>
                  ))}
                </ul>
              );
            }

            return block.ordered ? (
              <ol key={index} className={`${listClass} list-decimal`}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="pl-1">
                    {renderInline(item.text)}
                  </li>
                ))}
              </ol>
            ) : (
              <ul key={index} className={`${listClass} list-disc`}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="pl-1">
                    {renderInline(item.text)}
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

          case 'callout': {
            const config = CALLOUTS[block.variant];
            const Icon = config.icon;
            return (
              <aside
                key={index}
                className={`mt-6 rounded-2xl border px-5 py-4 text-[15px] leading-7 ${config.surface}`}
              >
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em]">
                  <Icon className={`h-4 w-4 ${config.iconClass}`} aria-hidden="true" />
                  {config.label}
                </p>
                <div className="mt-1.5">{renderProse(block.text)}</div>
              </aside>
            );
          }

          case 'code':
            return (
              <div key={index}>
                <CodeBlock code={block.code} language={block.language} title={block.title} />
              </div>
            );

          case 'codeGroup':
            return (
              <div key={index}>
                <CodeBlockGroup
                  blocks={block.blocks.map((codeBlock, blockIndex) => ({
                    ...codeBlock,
                    id: `${index}-${blockIndex}`,
                  }))}
                />
              </div>
            );

          case 'table':
            return (
              <div
                key={index}
                className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm"
              >
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50">
                      {block.headers.map((header, headerIndex) => (
                        <th
                          key={headerIndex}
                          scope="col"
                          className={`border-b border-slate-200 px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-slate-500 ${
                            ALIGN_CLASS[block.aligns[headerIndex] ?? 'left']
                          }`}
                        >
                          {renderInline(header)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className="even:bg-slate-50/50">
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className={`border-t border-slate-100 px-4 py-2.5 align-top leading-6 text-slate-700 ${
                              ALIGN_CLASS[block.aligns[cellIndex] ?? 'left']
                            }`}
                          >
                            {renderInline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'image': {
            const src = safeImageSrc(block.src);
            if (!src) return null;
            return (
              <figure key={index} className="mt-6">
                <img
                  src={src}
                  alt={block.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-2xl border border-slate-200"
                />
                {block.alt ? (
                  <figcaption className="mt-2 text-center text-xs text-slate-500">
                    {block.alt}
                  </figcaption>
                ) : null}
              </figure>
            );
          }

          case 'hr':
            return <hr key={index} className="my-8 border-slate-200" />;

          default:
            return null;
        }
      })}
    </div>
  );
}
