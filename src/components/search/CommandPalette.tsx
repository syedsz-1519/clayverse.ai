import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  BookMarked,
  Command,
  CornerDownLeft,
  ExternalLink,
  GraduationCap,
  MessageSquareText,
  Search,
  X,
} from 'lucide-react';
import {
  groupSearchResults,
  searchContent,
  suggestedSearches,
  type SearchEntry,
  type SearchKind,
} from '../../lib/search';

const KIND_ICONS: Record<SearchKind, typeof BookOpen> = {
  article: BookOpen,
  glossary: BookMarked,
  resource: ExternalLink,
  interview: MessageSquareText,
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function Highlight({ text, query }: { text: string; query: string }) {
  const tokens = query
    .trim()
    .split(/\s+/)
    .filter((token) => token.length > 1)
    .map((token) => token.toLocaleLowerCase());

  if (tokens.length === 0) return <>{text}</>;

  const pattern = new RegExp(`(${tokens.map(escapeRegExp).join('|')})`, 'gi');
  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, index) =>
        tokens.includes(part.toLocaleLowerCase()) ? (
          <mark
            key={index}
            className="rounded bg-teal-100 px-0.5 text-teal-900 dark:bg-teal-500/30 dark:text-teal-100"
          >
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

function useIsMac(): boolean {
  const [isMac, setIsMac] = useState(false);
  useEffect(() => {
    setIsMac(/mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent));
  }, []);
  return isMac;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const isMac = useIsMac();

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setActiveIndex(0);
    restoreFocusRef.current?.focus?.();
  }, []);

  const openPalette = useCallback(() => {
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if ((event.metaKey || event.ctrlKey) && key === 'k') {
        event.preventDefault();
        if (open) close();
        else openPalette();
        return;
      }

      if (event.key === 'Escape' && open) {
        event.preventDefault();
        close();
      }
    };

    const onOpenEvent = () => openPalette();

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('clayverse:open-search', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('clayverse:open-search', onOpenEvent);
    };
  }, [open, close, openPalette]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);

  const groups = useMemo(() => {
    const trimmed = query.trim();
    const results = trimmed ? searchContent(query, 40) : suggestedSearches(6);
    const maxPerGroup = trimmed ? 6 : 6;
    return groupSearchResults(results).map((group) => ({
      ...group,
      items: group.items.slice(0, maxPerGroup),
    }));
  }, [query]);

  const flatResults = useMemo(() => groups.flatMap((group) => group.items), [groups]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const go = useCallback(
    (entry: SearchEntry) => {
      if (entry.href.startsWith('http')) {
        window.open(entry.href, '_blank', 'noopener,noreferrer');
      } else {
        navigate(entry.href);
      }
      close();
    },
    [navigate, close],
  );

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (flatResults.length ? (index + 1) % flatResults.length : 0));
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) =>
        flatResults.length ? (index - 1 + flatResults.length) % flatResults.length : 0,
      );
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const entry = flatResults[activeIndex];
      if (entry) go(entry);
    }
  };

  const optionIndex = (entry: SearchEntry) => flatResults.findIndex((item) => item.id === entry.id);
  const activeEntry = flatResults[activeIndex];

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]"
        >
          <button
            type="button"
            aria-label="Close search"
            tabIndex={-1}
            onClick={close}
            className="absolute inset-0 h-full w-full cursor-default bg-slate-950/50 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search Clayverse"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white text-left shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Search lessons, glossary terms, resources…"
                aria-label="Search Clayverse"
                aria-controls="search-results"
                aria-activedescendant={activeEntry ? `search-option-${activeEntry.id}` : undefined}
                autoComplete="off"
                spellCheck={false}
                className="h-8 w-full bg-transparent text-[15px] font-medium text-slate-900 outline-none placeholder:text-slate-400"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
              <kbd className="hidden rounded-lg border border-slate-200 bg-slate-50 px-1.5 py-1 font-mono text-[10px] font-semibold text-slate-500 sm:block">
                ESC
              </kbd>
            </div>

            <div
              id="search-results"
              role="listbox"
              aria-label="Search results"
              className="max-h-[min(62vh,560px)] overflow-y-auto p-2"
            >
              {groups.length === 0 ? (
                <div className="px-5 py-12 text-center">
                  <p className="font-display text-lg font-bold text-slate-900">No matches</p>
                  <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-slate-500">
                    Nothing matched “{query.trim()}”. Try a broader term like “training”, “token”,
                    or “RAG”.
                  </p>
                </div>
              ) : (
                groups.map((group) => (
                  <div key={group.kind} className="py-1">
                    <p className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      {group.label}
                    </p>
                    {group.items.map((entry) => {
                      const index = optionIndex(entry);
                      const active = index === activeIndex;
                      const Icon = KIND_ICONS[entry.kind];
                      return (
                        <button
                          key={entry.id}
                          id={`search-option-${entry.id}`}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={() => go(entry)}
                          className={`flex w-full items-start gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors ${
                            active ? 'bg-teal-50' : 'hover:bg-slate-50'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                              active
                                ? 'bg-teal-600 text-white'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold text-slate-900">
                              <Highlight text={entry.title} query={query} />
                            </span>
                            <span className="mt-0.5 line-clamp-1 block text-xs leading-5 text-slate-500">
                              <Highlight text={entry.description} query={query} />
                            </span>
                          </span>
                          <span className="mt-1 hidden max-w-[140px] shrink-0 truncate text-right text-[10px] font-medium text-slate-400 sm:block">
                            {entry.meta}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-4 py-2.5 text-[11px] text-slate-500">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-slate-200 bg-white px-1 py-0.5 font-mono text-[10px]">↑</kbd>
                  <kbd className="rounded border border-slate-200 bg-white px-1 py-0.5 font-mono text-[10px]">↓</kbd>
                  to move
                </span>
                <span className="inline-flex items-center gap-1">
                  <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
                  to open
                </span>
              </div>
              {query.trim() ? (
                <Link
                  to={`/search?q=${encodeURIComponent(query.trim())}`}
                  onClick={close}
                  className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:text-teal-800"
                >
                  See all results
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1">
                  <Command className="h-3 w-3" aria-hidden="true" />
                  {isMac ? '⌘K' : 'Ctrl K'} anywhere
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

/** Small trigger used in the navbar and empty states. */
export function SearchTrigger({ className = '' }: { className?: string }) {
  const isMac = useIsMac();
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('clayverse:open-search'))}
      className={`inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-3 text-sm font-medium text-slate-500 shadow-sm transition-colors hover:border-teal-300 hover:text-slate-800 ${className}`}
      aria-label="Search lessons, terms and resources"
    >
      <Search className="h-4 w-4 text-slate-400" aria-hidden="true" />
      <span className="hidden xl:inline">Search</span>
      <kbd className="hidden rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500 xl:inline">
        {isMac ? '⌘K' : 'Ctrl K'}
      </kbd>
    </button>
  );
}

export function SearchInlineHint() {
  const isMac = useIsMac();
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
      <GraduationCap className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
      Press
      <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold">
        {isMac ? '⌘K' : 'Ctrl K'}
      </kbd>
      to search everything
    </span>
  );
}
