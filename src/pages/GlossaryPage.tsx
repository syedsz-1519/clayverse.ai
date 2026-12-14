import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { roadmapSections } from '../data/roadmapTerms';
import { usePageTitle } from '../hooks/usePageTitle';
import { EmptyState, PageHeader } from '../components/ui/PageState';

export default function GlossaryPage() {
  usePageTitle('AI glossary');
  const [query, setQuery] = useState('');

  const sections = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return roadmapSections;

    return roadmapSections
      .map((section) => ({
        ...section,
        terms: section.terms.filter(
          (term) =>
            term.title.toLowerCase().includes(needle) ||
            term.definition.toLowerCase().includes(needle),
        ),
      }))
      .filter((section) => section.terms.length > 0);
  }, [query]);

  const termCount = sections.reduce((total, section) => total + section.terms.length, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Reference"
        title="The AI glossary"
        description="Plain-language definitions for the terms that show up in every AI conversation. Search by word or by the idea you are trying to remember."
      />

      <div className="mt-8 max-w-xl">
        <label className="relative block">
          <span className="sr-only">Search glossary terms</span>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search terms, e.g. overfitting, token, RAG"
            className="h-12 w-full rounded-2xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-800 shadow-sm outline-none transition-colors placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
          />
        </label>
        <p className="mt-2 text-xs text-slate-500" aria-live="polite">
          {termCount} {termCount === 1 ? 'term' : 'terms'} shown
          {query ? ` for “${query}”` : ' across the roadmap'}
        </p>
      </div>

      <div className="mt-10 space-y-10">
        {sections.map((section) => (
          <section key={section.id} aria-labelledby={`glossary-${section.id}`}>
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-mono text-xs font-bold text-teal-600">{section.number}</span>
              <h2
                id={`glossary-${section.id}`}
                className="font-display text-xl font-bold tracking-tight text-slate-950"
              >
                {section.title}
              </h2>
              <span className="text-xs text-slate-400">
                {section.terms.length} {section.terms.length === 1 ? 'term' : 'terms'}
              </span>
            </div>
            <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-500">{section.subtitle}</p>

            <dl className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {section.terms.map((term) => (
                <div
                  key={term.title}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <dt className="font-semibold text-slate-900">{term.title}</dt>
                  <dd className="mt-1 text-sm leading-6 text-slate-600">{term.definition}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      {sections.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            icon={<Search className="h-6 w-6" aria-hidden="true" />}
            title="No matching terms"
            description="Try a shorter word or a different spelling. You can also clear the search to browse the full glossary."
            action={
              <button
                type="button"
                onClick={() => setQuery('')}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-teal-300 hover:text-teal-800"
              >
                Clear search
              </button>
            }
          />
        </div>
      ) : null}
    </div>
  );
}
