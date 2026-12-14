import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  ExternalLink,
  MessageSquareText,
  Search,
} from 'lucide-react';
import { usePageSeo } from '../lib/seo';
import {
  groupSearchResults,
  searchContent,
  suggestedSearches,
  type SearchKind,
} from '../lib/search';
import { EmptyState } from '../components/ui/PageState';

const KIND_ICONS: Record<SearchKind, typeof BookOpen> = {
  article: BookOpen,
  glossary: BookMarked,
  resource: ExternalLink,
  interview: MessageSquareText,
};

export default function SearchPage() {
  usePageSeo({
    title: 'Search',
    description:
      'Search every Clayverse lesson, glossary term, resource, and interview question from one page.',
    path: '/search',
    noIndex: true,
  });
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';

  const results = useMemo(() => (query.trim() ? searchContent(query, 80) : []), [query]);
  const groups = useMemo(() => groupSearchResults(results), [results]);
  const suggestions = useMemo(() => suggestedSearches(4), []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">Search</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Find the lesson you half-remember
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
          One search across every lesson, glossary term, resource, and interview question. Press{' '}
          <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
            Ctrl K
          </kbd>{' '}
          anywhere to open the quick palette.
        </p>
      </header>

      <label className="relative mt-7 block max-w-2xl">
        <span className="sr-only">Search everything</span>
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => {
            const next = event.target.value;
            setParams(next ? { q: next } : {}, { replace: true });
          }}
          placeholder="Try “overfitting”, “token”, “RAG”, or “recommendation”"
          className="h-14 w-full rounded-2xl border border-slate-200 bg-white pl-12 pr-4 text-base text-slate-900 shadow-sm outline-none transition-colors placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
          autoFocus
        />
      </label>

      {query.trim() ? (
        <p className="mt-3 text-xs text-slate-500" aria-live="polite">
          {results.length} {results.length === 1 ? 'result' : 'results'} for “{query.trim()}”
        </p>
      ) : null}

      {!query.trim() ? (
        <section className="mt-10">
          <h2 className="font-display text-lg font-bold text-slate-950">Start with a lesson</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {suggestions.map((entry) => (
              <Link
                key={entry.id}
                to={entry.href}
                className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:border-teal-300"
              >
                <p className="text-sm font-semibold text-slate-900 group-hover:text-teal-800">
                  {entry.title}
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">{entry.description}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {query.trim() && groups.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={<Search className="h-6 w-6" aria-hidden="true" />}
            title="No matches yet"
            description={`Nothing in the library matched “${query.trim()}”. Try a shorter word, a broader concept, or browse the tracks directly.`}
            action={
              <Link
                to="/tracks"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
              >
                Browse tracks
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
        </div>
      ) : null}

      <div className="mt-10 space-y-9">
        {groups.map((group) => (
          <section key={group.kind} aria-labelledby={`search-group-${group.kind}`}>
            <div className="flex items-center gap-2">
              {(() => {
                const Icon = KIND_ICONS[group.kind];
                return <Icon className="h-4 w-4 text-teal-600" aria-hidden="true" />;
              })()}
              <h2
                id={`search-group-${group.kind}`}
                className="font-display text-lg font-bold text-slate-950"
              >
                {group.label}
              </h2>
              <span className="text-xs text-slate-400">{group.items.length}</span>
            </div>

            <ul className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {group.items.map((entry) => (
                <li key={entry.id}>
                  {entry.href.startsWith('http') ? (
                    <a
                      href={entry.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-start gap-4 px-4 py-4 transition-colors hover:bg-teal-50/40"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-slate-900 group-hover:text-teal-800">
                          {entry.title}
                        </span>
                        <span className="mt-0.5 line-clamp-2 block text-sm leading-6 text-slate-500">
                          {entry.description}
                        </span>
                        <span className="mt-1 block text-[11px] font-medium text-slate-400">
                          {entry.meta}
                        </span>
                      </span>
                      <ExternalLink
                        className="mt-1 h-4 w-4 shrink-0 text-slate-300 group-hover:text-teal-600"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <Link
                      to={entry.href}
                      className="group flex items-start gap-4 px-4 py-4 transition-colors hover:bg-teal-50/40"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-slate-900 group-hover:text-teal-800">
                          {entry.title}
                        </span>
                        <span className="mt-0.5 line-clamp-2 block text-sm leading-6 text-slate-500">
                          {entry.description}
                        </span>
                        <span className="mt-1 block text-[11px] font-medium text-slate-400">
                          {entry.meta}
                        </span>
                      </span>
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-teal-600"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
