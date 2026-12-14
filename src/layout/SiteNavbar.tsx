import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  Code2,
  GraduationCap,
  Home,
  LayoutDashboard,
  Library,
  LogIn,
  LogOut,
  Map,
  Menu,
  MessageSquareText,
  Search,
  X,
} from 'lucide-react';
import ClayLogo from '../components/ClayLogo';
import ThemeToggle from '../components/ThemeToggle';
import { SearchTrigger } from '../components/search/CommandPalette';
import { useAuth } from '../contexts/AuthContext';
import {
  SUPPORTED_LANGUAGES,
  useLanguageMultilingual,
  type Language,
} from '../hooks/useLanguageMultilingual';
import { LANGUAGE_LABELS } from '../lib/languages';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/tracks', label: 'Tracks', icon: Map },
  { to: '/practice', label: 'Practice', icon: Code2 },
  { to: '/interview', label: 'Interview', icon: MessageSquareText },
  { to: '/glossary', label: 'Glossary', icon: Library },
  { to: '/resources', label: 'Resources', icon: BookOpen },
];

function LanguageSelect({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLanguageMultilingual();

  return (
    <label className={`relative flex items-center ${className}`}>
      <span className="sr-only">Interface language</span>
      <select
        value={lang}
        onChange={(event) => setLang(event.target.value as Language)}
        className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-white/90 pl-3 pr-9 text-sm font-semibold text-slate-700 shadow-sm outline-none transition-colors hover:border-teal-300 focus-visible:border-teal-500 focus-visible:ring-2 focus-visible:ring-teal-500/20"
      >
        {SUPPORTED_LANGUAGES.map((code) => (
          <option key={code} value={code}>
            {LANGUAGE_LABELS[code]}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-3 h-4 w-4 text-slate-400"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="m5 7.5 5 5 5-5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </label>
  );
}

export default function SiteNavbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const authHref = user ? '/dashboard' : '/login';
  const authLabel = user ? 'Dashboard' : 'Sign in';

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 28 }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          isScrolled
            ? 'border-slate-200 bg-white/98 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.55)] backdrop-blur-xl'
            : 'border-slate-200/90 bg-white/95 backdrop-blur-xl'
        }`}
      >
        <nav
          className="mx-auto flex h-14 max-w-[1400px] items-center gap-2 px-3 sm:px-5 lg:px-7"
          aria-label="Main navigation"
        >
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            aria-label="Clayverse AI home"
          >
            <ClayLogo size={36} />
            <span className="flex flex-col">
              <span className="font-display text-[19px] font-black leading-none tracking-[-0.03em] text-slate-950">
                Clayverse
              </span>
              <span className="mt-1 text-[9px] font-bold uppercase leading-none tracking-[0.12em] text-emerald-700">
                Learn AI
              </span>
            </span>
          </Link>

          <div className="ml-5 hidden h-full items-center gap-0 lg:flex">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative inline-flex h-14 items-center gap-1.5 px-3.5 text-[13px] font-bold transition-colors ${
                      isActive
                        ? 'text-emerald-700 after:absolute after:inset-x-2 after:bottom-0 after:h-[3px] after:rounded-t-full after:bg-emerald-600'
                        : 'text-slate-600 hover:text-slate-950'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </NavLink>
              );
            })}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <SearchTrigger />
            <div className="hidden sm:block">
              <LanguageSelect className="w-[164px]" />
            </div>
            <div className="hidden xl:block">
              <ThemeToggle />
            </div>

            <Link
              to={authHref}
              className="hidden h-10 items-center gap-2 rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 sm:inline-flex"
            >
              {user ? (
                <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
              ) : (
                <LogIn className="h-4 w-4" aria-hidden="true" />
              )}
              {authLabel}
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 shadow-sm transition-colors hover:border-teal-300 lg:hidden"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 h-full w-full bg-slate-950/40 backdrop-blur-sm"
            />

            <motion.div
              id="mobile-navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="absolute right-0 top-0 flex h-full w-[min(360px,88vw)] flex-col overflow-y-auto bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                <div className="flex items-center gap-2.5">
                  <ClayLogo size={32} />
                  <span className="font-display text-base font-bold text-slate-950">Menu</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-1 flex-col gap-6 px-6 py-6">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    window.dispatchEvent(new Event('clayverse:open-search'));
                  }}
                  className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm font-semibold text-slate-600 transition-colors hover:border-teal-300 hover:text-slate-900"
                >
                  <Search className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  Search lessons, terms, resources
                </button>

                <div className="space-y-1.5">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        onClick={() => setIsOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                            isActive
                              ? 'bg-teal-50 text-teal-800'
                              : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950'
                          }`
                        }
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white">
                          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        {item.label}
                      </NavLink>
                    );
                  })}
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                    Language
                  </p>
                  <LanguageSelect className="w-full" />
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 p-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">Appearance</p>
                    <p className="text-xs text-slate-500">Theme and contrast</p>
                  </div>
                  <ThemeToggle />
                </div>

                <div className="space-y-2">
                  <Link
                    to={authHref}
                    onClick={() => setIsOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
                  >
                    {user ? (
                      <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <LogIn className="h-4 w-4" aria-hidden="true" />
                    )}
                    {authLabel}
                  </Link>

                  {user ? (
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setIsOpen(false);
                      }}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      Log out
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="border-t border-slate-100 px-6 py-6">
                <Link
                  to="/tracks"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-100"
                >
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  Browse learning tracks
                </Link>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
