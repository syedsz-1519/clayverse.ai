import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Home } from 'lucide-react';
import { usePageSeo } from '../lib/seo';

const LINKS = [
  { to: '/tracks', label: 'Learning tracks' },
  { to: '/glossary', label: 'AI glossary' },
  { to: '/practice', label: 'Practice' },
  { to: '/interview', label: 'Clay mock interviewer' },
];

export default function NotFoundPage() {
  usePageSeo({
    title: 'Page not found',
    description: 'This page does not exist. Browse the learning tracks, glossary, practice, or Clay interviewer instead.',
    noIndex: true,
  });

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-sm font-bold tracking-[0.2em] text-teal-600">404</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-950">
        This page took a different path
      </h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
        The link may be outdated, or the lesson may have moved while the catalogue was being
        reorganised. These routes are definitely open:
      </p>

      <ul className="mt-6 grid w-full gap-2 sm:grid-cols-2">
        {LINKS.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-teal-300 hover:text-teal-800"
            >
              {link.label}
              <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Back home
        </Link>
        <Link
          to="/tracks"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-teal-300 hover:text-teal-800"
        >
          <Compass className="h-4 w-4" aria-hidden="true" />
          Browse the catalogue
        </Link>
      </div>
    </div>
  );
}
