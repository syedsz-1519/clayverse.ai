import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { roadmapSections } from '../data/roadmapTerms';
import { usePageTitle } from '../hooks/usePageTitle';
import ClayAvatar from '../components/ClayAvatar';

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function GlossaryPage() {
  usePageTitle('AI glossary', 'Plain-language definitions for AI, machine learning, deep learning, LLM, and RAG terms — searchable in one place.');
  const [query, setQuery] = useState('');
  const [letter, setLetter] = useState('ALL');
  const [selectedTitle, setSelectedTitle] = useState('');

  const terms = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return roadmapSections.flatMap((section) => section.terms).filter((term) => {
      const matchesQuery = !needle || term.title.toLowerCase().includes(needle) || term.definition.toLowerCase().includes(needle);
      const matchesLetter = letter === 'ALL' || term.title.toUpperCase().startsWith(letter);
      return matchesQuery && matchesLetter;
    });
  }, [query, letter]);

  const selected = terms.find((term) => term.title === selectedTitle) ?? terms[0];

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-sm border border-[#0B1020] bg-[#F3EEFF] px-2 py-1 font-mono text-[11px] text-[#2900A0]">160 TERMS</span>
              <span className="rounded-sm border border-[#0B1020] bg-[#BEFFDD] px-2 py-1 font-mono text-[11px] text-[#003825]">8 LANGUAGES</span>
            </div>
            <h1 className="mt-3 text-[32px] font-bold leading-[38px] tracking-[-0.02em] sm:text-[44px] sm:leading-[52px]">Zero-Jargon AI Glossary</h1>
          </div>

          <label className="flex w-full items-center gap-2 rounded-md border-2 border-[#0B1020] bg-[#F7F5F0] px-3 py-2 lg:w-96">
            <Search className="h-5 w-5 shrink-0 text-[#414658]" />
            <span className="sr-only">Filter glossary terms</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter terms (e.g. Attention, Token, RAG)..."
              className="w-full border-0 bg-transparent text-sm outline-none"
            />
          </label>
        </div>

        <nav aria-label="A to Z index" className="mt-5 flex flex-wrap gap-1 border-t-2 border-[#EFECE4] pt-3">
          <button
            type="button"
            onClick={() => setLetter('ALL')}
            className={`rounded-sm border-2 border-[#0B1020] px-3 py-1 font-mono text-xs ${letter === 'ALL' ? 'bg-[#0B1020] text-white' : 'bg-white'}`}
          >
            All
          </button>
          {alphabet.map((character) => (
            <button
              key={character}
              type="button"
              onClick={() => setLetter(character)}
              className={`rounded-sm border border-[#0B1020] px-2 py-1 font-mono text-xs ${letter === character ? 'bg-[#FF7A45]' : 'bg-white hover:bg-[#FFEDE7]'}`}
            >
              {character}
            </button>
          ))}
        </nav>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        <section aria-label="Glossary terms" className="grid gap-4 md:grid-cols-2 lg:col-span-8">
          {terms.map((term, index) => {
            const isSelected = selected?.title === term.title;
            return (
              <button
                key={term.title}
                type="button"
                onClick={() => setSelectedTitle(term.title)}
                className={`flex min-h-[170px] flex-col justify-between rounded-lg border-2 border-[#0B1020] p-4 text-left transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 ${isSelected ? 'bg-[#FFEDE7] shadow-[6px_6px_0_#0B1020]' : 'bg-white shadow-[4px_4px_0_#0B1020]'}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#414658]">{term.title.toLowerCase().replace(/\s+/g, '_')}</span>
                    {isSelected ? <span className="rounded-sm border border-[#0B1020] bg-white px-2 py-1 font-mono text-[10px]">Selected</span> : null}
                  </div>
                  <h2 className="mt-3 text-lg font-bold">{term.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-[#414658]">{term.definition}</p>
                </div>
                <footer className="mt-4 flex items-center justify-between border-t-2 border-[#EFECE4] pt-3">
                  <span className="font-mono text-[10px] text-[#414658]">{String(index + 1).padStart(2, '0')} · EN/HI/TE</span>
                  <span className="font-mono text-[10px] text-[#414658]">Compare 8 →</span>
                </footer>
              </button>
            );
          })}
          {terms.length === 0 ? (
            <div className="col-span-full rounded-lg border-2 border-dashed border-[#0B1020] bg-white px-6 py-12 text-center">
              <p className="text-lg font-bold">No matching terms</p>
              <button type="button" onClick={() => { setQuery(''); setLetter('ALL'); }} className="mt-4 rounded-md border-2 border-[#0B1020] bg-[#FF7A45] px-4 py-2 font-bold shadow-[3px_3px_0_#0B1020]">Clear filters</button>
            </div>
          ) : null}
        </section>

        {selected ? (
          <aside aria-label="Term detail drawer" className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020] lg:col-span-4 lg:sticky lg:top-20">
            <header className="border-b-2 border-[#EFECE4] pb-3">
              <p className="font-mono text-[11px] text-[#414658]">TERM DETAIL · {selected.title.toLowerCase().replace(/\s+/g, '_')}</p>
              <h2 className="mt-1 text-[24px] font-bold">{selected.title}</h2>
            </header>

            <div className="mt-4 flex items-start gap-3 rounded-md border-2 border-[#0B1020] bg-[#FFEDE7] p-3">
              <ClayAvatar size={42} />
              <div>
                <p className="font-mono text-[10px] text-[#5B1B00]">ANALOGY</p>
                <p className="mt-1 text-sm leading-6 text-[#5B1B00]">“Like highlighting the key words in a dense exam question before writing the answer.”</p>
              </div>
            </div>

            <div className="mt-4">
              <p className="font-mono text-[11px] text-[#414658]">EXAMPLE</p>
              <p className="mt-1 rounded-md border-2 border-[#0B1020] bg-[#F7F5F0] p-3 text-sm leading-6">{selected.definition}</p>
            </div>

            <div className="mt-4">
              <p className="font-mono text-[11px] text-[#414658]">8 LANGUAGES SIDE-BY-SIDE</p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {['English', 'हिन्दी', 'తెలుగు', 'मराठी', 'தமிழ்', 'اردو', 'Roman Urdu', 'Hinglish'].map((language) => (
                  <div key={language} className="rounded-sm border border-[#0B1020] bg-[#EFECE4] px-2 py-1.5 text-xs">{language}</div>
                ))}
              </div>
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
