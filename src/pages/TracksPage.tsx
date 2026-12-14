import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Layers,
  Lightbulb,
  Search,
  Sparkles,
  TerminalSquare,
} from 'lucide-react';
import { useLanguageMultilingual, SUPPORTED_LANGUAGES } from '../hooks/useLanguageMultilingual';
import { usePageTitle } from '../hooks/usePageTitle';
import { LANGUAGE_LABELS } from '../lib/languages';
import { listTracks } from '../lib/content/loader';
import ClayAvatar from '../components/ClayAvatar';

const TRACK_COLORS = [
  { icon: Lightbulb, soft: 'bg-[#FFEDE7]', accent: 'bg-[#FF7A45]' },
  { icon: BrainCircuit, soft: 'bg-[#F3EEFF]', accent: 'bg-[#6C5CE7]' },
  { icon: Sparkles, soft: 'bg-[#BEFFDD]', accent: 'bg-[#2EE6A6]' },
];

export default function TracksPage() {
  usePageTitle('Learning tracks', 'Three structured learning tracks — AI foundations, machine learning, and generative AI — with short lessons that build on each other.');
  const navigate = useNavigate();
  const { lang, setLang } = useLanguageMultilingual();
  const tracks = useMemo(() => listTracks(lang), [lang]);
  const [query, setQuery] = useState('');

  const totalArticles = tracks.reduce((total, track) => total + track.articleCount, 0);
  const totalMinutes = tracks.reduce((total, track) => total + track.readingMinutes, 0);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:gap-12 lg:px-8 lg:py-10">
      <section className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-sm border-2 border-[#0B1020] bg-[#BEFFDD] px-3 py-1 font-mono text-xs font-medium text-[#003825]">
              $ free &amp; open-source
            </span>
            <span className="rounded-sm border-2 border-[#0B1020] bg-[#F3EEFF] px-3 py-1 font-mono text-xs font-medium text-[#2900A0]">
              // built for South Asia
            </span>
          </div>

          <h1 className="mt-5 max-w-2xl text-[32px] font-bold leading-[38px] tracking-[-0.02em] text-[#0B1020] sm:text-[44px] sm:leading-[52px]">
            AI seekho apni zubaan mein
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-7 text-[#414658] sm:text-lg">
            Learn AI, Machine Learning &amp; GenAI step by step — zero jargon, hands-on lessons, and friendly guides in 8 languages.
          </p>

          <form
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
            }}
            className="mt-6 flex items-center gap-3 rounded-lg border-2 border-[#0B1020] bg-white p-3 shadow-[4px_4px_0_#0B1020]"
          >
            <Search className="h-5 w-5 shrink-0 text-[#414658]" aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              type="search"
              aria-label="Search tracks, terms, or labs"
              placeholder="Search 'Neural Networks', 'RAG', or 'Python'..."
              className="w-full border-0 bg-transparent text-sm text-[#0B1020] outline-none placeholder:text-[#414658] sm:text-base"
            />
            <kbd className="hidden rounded-sm border border-[#0B1020] bg-[#EFECE4] px-2 py-1 font-mono text-xs text-[#414658] sm:block">Ctrl+K</kbd>
            <button
              type="submit"
              className="rounded-md border-2 border-[#0B1020] bg-[#0B1020] px-4 py-2 text-sm font-bold text-white shadow-[3px_3px_0_#FF7A45] transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#FF7A45]"
            >
              Search
            </button>
          </form>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/tracks"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B1020] bg-[#FF7A45] px-5 py-3 text-sm font-bold text-[#0B1020] shadow-[3px_3px_0_#0B1020] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#0B1020]"
            >
              Start Learning
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              to="/practice"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B1020] bg-[#6C5CE7] px-5 py-3 text-sm font-bold text-white shadow-[3px_3px_0_#0B1020] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#0B1020]"
            >
              <TerminalSquare className="h-5 w-5" aria-hidden="true" />
              Try AI Arena
            </Link>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-xl border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020]">
            <div className="flex h-64 items-center justify-center rounded-lg border-2 border-[#0B1020] bg-[#F7F5F0]">
              <div className="relative flex items-center gap-8">
                <ClayAvatar size={96} className="animate-[clayFloat_4s_ease-in-out_infinite]" />
                <Bot className="h-16 w-16 text-[#6C5CE7]" strokeWidth={1.5} aria-hidden="true" />
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between px-1 font-mono text-xs text-[#414658]">
              <span>// Clay is ready to help</span>
              <span className="rounded-sm border border-[#0B1020] bg-[#BEFFDD] px-2 py-1 text-[#003825]">{tracks.length} tracks</span>
            </div>
          </div>
        </aside>
      </section>

      <section aria-label="Supported languages" className="flex flex-wrap justify-center gap-2">
        {SUPPORTED_LANGUAGES.map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            className={`rounded-full border-2 border-[#0B1020] px-4 py-2 text-sm font-bold shadow-[3px_3px_0_#0B1020] transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#0B1020] ${
              lang === code ? 'bg-[#0B1020] text-white' : 'bg-white text-[#0B1020]'
            }`}
          >
            {LANGUAGE_LABELS[code]}
          </button>
        ))}
      </section>

      <section aria-label="Learning tracks" className="flex flex-col gap-5">
        <header className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-[32px] font-bold leading-[38px] tracking-[-0.015em] text-[#0B1020]">Learning Tracks</h2>
            <p className="mt-1 text-sm text-[#414658]">Pick a structured path and earn XP as you finish chapters.</p>
          </div>
          <Link to="/courses/ai-fundamentals" className="hidden text-sm font-bold text-[#0B1020] underline decoration-2 underline-offset-4 hover:text-[#6C5CE7] sm:block">
            View full syllabus
          </Link>
        </header>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {tracks.map((track, index) => {
            const Icon = TRACK_COLORS[index % TRACK_COLORS.length].icon;
            const soft = TRACK_COLORS[index % TRACK_COLORS.length].soft;
            const progress = [80, 45, 65][index] ?? 0;

            return (
              <Link
                key={track.slug}
                to={`/tracks/${track.slug}`}
                className="group flex min-h-[220px] flex-col justify-between rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020] transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#0B1020]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-md border-2 border-[#0B1020] ${soft}`}>
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="relative flex h-12 w-12 items-center justify-center" aria-label={`${progress}% complete`}>
                    <svg className="h-12 w-12 -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="15" fill="none" stroke="#EFECE4" strokeWidth="3.5" />
                      <circle cx="18" cy="18" r="15" fill="none" stroke="#2EE6A6" strokeWidth="3.5" strokeDasharray="94.2" strokeDashoffset={94.2 - (94.2 * progress) / 100} strokeLinecap="round" />
                    </svg>
                    <span className="absolute font-mono text-xs">{progress}%</span>
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="text-xl font-bold text-[#0B1020]">{track.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#414658]">{track.description}</p>
                </div>

                <footer className="mt-5 flex items-center justify-between border-t-2 border-[#EFECE4] pt-3">
                  <span className="rounded-sm border border-[#0B1020] bg-[#FFEDE7] px-2 py-1 font-mono text-xs text-[#5B1B00]">
                    $ {track.courses[0]?.level.toLowerCase() ?? 'beginner'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[#414658]">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    {track.articleCount} lessons
                  </span>
                </footer>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-3 divide-x-2 divide-[#0B1020] overflow-hidden rounded-lg border-2 border-[#0B1020] bg-white">
          <div className="px-3 py-4 text-center">
            <p className="font-mono text-xl font-bold">{tracks.length}</p>
            <p className="mt-1 text-xs text-[#414658]">Tracks</p>
          </div>
          <div className="px-3 py-4 text-center">
            <p className="font-mono text-xl font-bold">{totalArticles}</p>
            <p className="mt-1 text-xs text-[#414658]">Lessons</p>
          </div>
          <div className="px-3 py-4 text-center">
            <p className="font-mono text-xl font-bold">{totalMinutes}</p>
            <p className="mt-1 text-xs text-[#414658]">Minutes</p>
          </div>
        </div>
      </section>
    </div>
  );
}
