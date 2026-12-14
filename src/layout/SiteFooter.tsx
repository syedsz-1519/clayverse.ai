import { Link } from 'react-router-dom';
import { BookOpen, Heart, Sparkles } from 'lucide-react';
import ClayLogo from '../components/ClayLogo';

const COLUMNS = [
  {
    title: 'Learn',
    links: [
      { to: '/tracks', label: 'Learning tracks' },
      { to: '/glossary', label: 'AI glossary' },
      { to: '/resources', label: 'Resources' },
      { to: '/practice', label: 'Practice' },
    ],
  },
  {
    title: 'Prepare',
    links: [
      { to: '/interview', label: 'Clay mock interviewer' },
      { to: '/dashboard', label: 'Dashboard' },
      { to: '/bookmarks', label: 'Bookmarks' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { to: '/about', label: 'About Clayverse' },
      { to: '/login', label: 'Sign in' },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t-2 border-[#0B1020] bg-[#FFFFFF]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <ClayLogo size={34} />
            <span className="font-display text-lg font-bold tracking-tight text-slate-950">
              Clayverse
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">
            A free, beginner-safe learning platform for AI, machine learning, and generative
            systems. Clear explanations, honest practice, and an interview coach who never runs
            out of patience.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0B1020] bg-[#FFEDE7] px-3 py-1 text-[#5B1B00] shadow-[2px_2px_0_#0B1020]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Free and open source
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0B1020] bg-[#F3EEFF] px-3 py-1 text-[#2900A0] shadow-[2px_2px_0_#0B1020]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              8 languages
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm font-medium text-slate-600 transition-colors hover:text-teal-700"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t-2 border-[#0B1020]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-[#414658] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Clayverse AI. Built by students, for students.</p>
          <p className="inline-flex items-center gap-1.5">
            Made with <Heart className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" /> for
            learners everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
