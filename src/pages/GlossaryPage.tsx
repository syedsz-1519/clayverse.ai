import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { roadmapSections } from '../data/roadmapTerms';
import { usePageTitle } from '../hooks/usePageTitle';

export default function GlossaryPage() {
  usePageTitle('AI glossary', 'Plain-language definitions for AI, machine learning, deep learning, LLM, and RAG terms — searchable in one place.');
  const [query, setQuery] = useState('');

  const sections = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return roadmapSections;
    return roadmapSections
      .map((section) => ({
        ...section,
        terms: section.terms.filter((term) =>
          term.title.toLowerCase().includes(needle) || term.definition.toLowerCase().includes(needle),
        ),
      }))
      .filter((section) => section.terms.length > 0);
  }, [query]);

  const termCount = sections.reduce((total, section) => total + section.terms.length, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020] sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#414658]">$ zero-jargon glossary</p>
            <h1 className="mt-2 text-[32px] font-bold leading-[38px] tracking-[-0.02em] text-[#0B1020] sm:text-[44px] sm:leading-[52px]">
              Speak AI clearly
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#414658]">
              Short definitions, friendly examples, and no unexplained alphabet soup.
            </p>
          </div>

          <label className="relative block w-full lg:w-[420px]">
            <span className="sr-only">Search glossary terms</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#414658]" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search 'overfitting', 'token', 'RAG'..."
              className="h-12 w-full rounded-md border-2 border-[#0B1020] bg-[#F7F5F0] pl-12 pr-4 text-sm text-[#0B1020] outline-none placeholder:text-[#414658] focus:ring-2 focus:ring-[#6C5CE7]"
            />
          </label>
        </div>
        <p className="mt-3 font-mono text-xs text-[#414658]" aria-live="polite">
          // {termCount} {termCount === 1 ? 'term' : 'terms'} shown
        </p>
      </header>

      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav className="sticky top-20 rounded-lg border-2 border-[#0B1020] bg-white p-4 shadow-[4px_4px_0_#0B1020]">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#414658]">Jump to</p>
            <ul className="mt-3 space-y-1">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#glossary-${section.id}`}
                    className="flex items-center justify-between rounded-sm px-2 py-2 text-sm font-semibold text-[#414658] hover:bg-[#FFEDE7] hover:text-[#0B1020]"
                  >
                    <span>{section.title}</span>
                    <span className="font-mono text-xs">{section.terms.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <main className="space-y-6 lg:col-span-9">
          {sections.map((section) => (
            <section
              key={section.id}
              id={`glossary-${section.id}`}
              className="scroll-mt-24 rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020]"
            >
              <div className="flex items-baseline gap-3 border-b-2 border-[#EFECE4] pb-3">
                <span className="font-mono text-sm font-bold text-[#FF7A45]">{section.number}</span>
                <h2 className="text-xl font-bold text-[#0B1020]">{section.title}</h2>
                <span className="font-mono text-xs text-[#414658]">{section.terms.length} terms</span>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-[#414658]">{section.subtitle}</p>

              <dl className="mt-4 grid gap-3 md:grid-cols-2">
                {section.terms.map((term) => (
                  <div
                    key={term.title}
                    className="rounded-md border-2 border-[#0B1020] bg-[#F7F5F0] p-4 transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                  >
                    <dt className="text-sm font-bold text-[#0B1020]">{term.title}</dt>
                    <dd className="mt-1 text-sm leading-6 text-[#414658]">{term.definition}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}

          {sections.length === 0 ? (
            <div className="rounded-lg border-2 border-dashed border-[#0B1020] bg-white px-6 py-12 text-center">
              <p className="text-lg font-bold">No matching terms</p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#414658]">
                Try a shorter word or a different spelling.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-5 rounded-md border-2 border-[#0B1020] bg-[#FF7A45] px-4 py-2 text-sm font-bold shadow-[3px_3px_0_#0B1020]"
              >
                Clear search
              </button>
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
