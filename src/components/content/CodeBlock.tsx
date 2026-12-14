import { useMemo, useRef, useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { copyTextToClipboard } from '../CopyCodeButton';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

interface CodeGroupBlock extends CodeBlockProps {
  id: string;
}

type TokenType = 'plain' | 'keyword' | 'string' | 'comment' | 'number' | 'function' | 'operator';

interface Token {
  text: string;
  type: TokenType;
}

const KEYWORDS = new Set([
  // Python
  'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or', 'import',
  'from', 'as', 'class', 'with', 'try', 'except', 'finally', 'raise', 'pass', 'break',
  'continue', 'lambda', 'yield', 'none', 'true', 'false', 'self', 'async', 'await', 'print',
  // JavaScript / TypeScript
  'const', 'let', 'var', 'function', 'new', 'this', 'throw', 'typeof', 'instanceof', 'null',
  'undefined', 'interface', 'type', 'extends', 'implements', 'public', 'private', 'readonly',
  'enum', 'satisfies', 'void', 'never', 'unknown', 'any', 'string', 'number', 'boolean',
  'export', 'default', 'of', 'switch', 'case', 'catch', 'delete', 'static', 'get', 'set',
  // SQL
  'select', 'from', 'where', 'join', 'left', 'right', 'inner', 'outer', 'on', 'group', 'by',
  'order', 'having', 'limit', 'offset', 'insert', 'into', 'values', 'update', 'set', 'delete',
  'create', 'table', 'index', 'distinct', 'count', 'sum', 'avg', 'min', 'max', 'null', 'as',
  // Shell
  'then', 'fi', 'do', 'done', 'echo', 'export', 'cd', 'npm', 'npx', 'git', 'curl', 'pip',
  'node', 'bash', 'sudo',
]);

const COMMENT_MARKERS: Record<string, string[]> = {
  python: ['#'],
  bash: ['#'],
  shell: ['#'],
  sh: ['#'],
  javascript: ['//'],
  typescript: ['//'],
  js: ['//'],
  ts: ['//'],
  tsx: ['//'],
  jsx: ['//'],
  sql: ['--'],
};

function normalizeLanguage(language = 'text'): string {
  const value = language.toLowerCase();
  const aliases: Record<string, string> = {
    py: 'python',
    js: 'javascript',
    ts: 'typescript',
    tsx: 'typescript',
    jsx: 'javascript',
    sh: 'bash',
    shell: 'bash',
    zsh: 'bash',
    yml: 'yaml',
  };
  return aliases[value] ?? value;
}

function tokenizeLine(line: string, language: string): Token[] {
  const lang = normalizeLanguage(language);
  const commentMarkers = COMMENT_MARKERS[lang] ?? [];
  const tokens: Token[] = [];

  const push = (text: string, type: TokenType) => {
    if (!text) return;
    const last = tokens[tokens.length - 1];
    if (last && last.type === type) last.text += text;
    else tokens.push({ text, type });
  };

  let index = 0;
  while (index < line.length) {
    const rest = line.slice(index);

    const marker = commentMarkers.find((candidate) => rest.startsWith(candidate));
    if (marker) {
      push(rest, 'comment');
      break;
    }

    const character = line[index];

    if (character === '"' || character === "'" || character === '`') {
      let cursor = index + 1;
      while (cursor < line.length) {
        if (line[cursor] === '\\') {
          cursor += 2;
          continue;
        }
        if (line[cursor] === character) {
          cursor += 1;
          break;
        }
        cursor += 1;
      }
      push(line.slice(index, cursor), 'string');
      index = cursor;
      continue;
    }

    if (/\d/.test(character) && (index === 0 || !/[\w$]/.test(line[index - 1]))) {
      const match = /^\d+(?:\.\d+)?/.exec(rest);
      if (match) {
        push(match[0], 'number');
        index += match[0].length;
        continue;
      }
    }

    if (/[A-Za-z_$]/.test(character)) {
      const match = /^[A-Za-z_$][\w$]*/.exec(rest);
      if (match) {
        const word = match[0];
        const following = rest.slice(word.length);
        if (KEYWORDS.has(word.toLowerCase())) push(word, 'keyword');
        else if (/^\s*\(/.test(following)) push(word, 'function');
        else push(word, 'plain');
        index += word.length;
        continue;
      }
    }

    if (/[=+\-*/<>!&|%^~]/.test(character)) {
      const match = /^[=+\-*/<>!&|%^~]+/.exec(rest);
      if (match) {
        push(match[0], 'operator');
        index += match[0].length;
        continue;
      }
    }

    push(character, 'plain');
    index += 1;
  }

  return tokens;
}

const TOKEN_CLASSES: Record<TokenType, string> = {
  plain: 'text-slate-100',
  keyword: 'text-fuchsia-300',
  string: 'text-emerald-300',
  comment: 'text-slate-500 italic',
  number: 'text-amber-300',
  function: 'text-sky-300',
  operator: 'text-slate-400',
};

function CopyButton({ code, label = 'Copy code' }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  const copy = async () => {
    const ok = await copyTextToClipboard(code);
    if (!ok) return;
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/80 px-2.5 py-1.5 text-[11px] font-semibold text-slate-300 transition-colors hover:border-teal-500/60 hover:text-white"
      aria-label={copied ? 'Copied' : label}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

function CodeSurface({ code, language = 'text' }: CodeBlockProps) {
  const lines = useMemo(() => code.replace(/\t/g, '  ').split('\n'), [code]);
  const lang = normalizeLanguage(language);

  return (
    <div className="overflow-x-auto p-4" dir="ltr">
      <pre className="m-0 font-mono text-[12.5px] leading-6">
        <code>
          {lines.map((line, lineIndex) => (
            <span key={lineIndex} className="grid grid-cols-[2.25rem_minmax(0,1fr)]">
              <span
                aria-hidden="true"
                className="select-none pr-3 text-right font-mono text-[11px] text-slate-600"
              >
                {lineIndex + 1}
              </span>
              <span className="whitespace-pre">
                {line.length === 0 ? (
                  '\u00A0'
                ) : (
                  tokenizeLine(line, lang).map((token, tokenIndex) => (
                    <span key={tokenIndex} className={TOKEN_CLASSES[token.type]}>
                      {token.text}
                    </span>
                  ))
                )}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

function LanguageBadge({ language = 'text', title }: Pick<CodeBlockProps, 'language' | 'title'>) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <Terminal className="h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
      <span className="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-teal-300">
        {normalizeLanguage(language)}
      </span>
      {title ? (
        <span className="truncate font-mono text-[11px] text-slate-400">{title}</span>
      ) : null}
    </div>
  );
}

export default function CodeBlock({ code, language = 'text', title }: CodeBlockProps) {
  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-lg">
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/80 px-3 py-2">
        <LanguageBadge language={language} title={title} />
        <CopyButton code={code} />
      </div>
      <CodeSurface code={code} language={language} />
    </div>
  );
}

interface CodeGroupProps {
  blocks: CodeGroupBlock[];
}

export function CodeBlockGroup({ blocks }: CodeGroupProps) {
  const [activeId, setActiveId] = useState(blocks[0]?.id ?? '');
  const active = blocks.find((block) => block.id === activeId) ?? blocks[0];

  if (!active) return null;

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-3 py-2">
        <div role="tablist" aria-label="Code examples" className="flex flex-wrap gap-1">
          {blocks.map((block) => {
            const selected = block.id === active.id;
            return (
              <button
                key={block.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`code-panel-${block.id}`}
                id={`code-tab-${block.id}`}
                onClick={() => setActiveId(block.id)}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  selected
                    ? 'bg-teal-500/15 text-teal-200'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {block.title || normalizeLanguage(block.language)}
              </button>
            );
          })}
        </div>
        <CopyButton code={active.code} />
      </div>
      <div
        role="tabpanel"
        id={`code-panel-${active.id}`}
        aria-labelledby={`code-tab-${active.id}`}
      >
        <CodeSurface code={active.code} language={active.language} />
      </div>
    </div>
  );
}
