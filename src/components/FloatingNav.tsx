import { useEffect, useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  Home,
  Layers,
  LogOut,
  Map,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import ClayLogo from './ClayLogo';
import Button from './ui/Button';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../contexts/AuthContext';
import {
  SUPPORTED_LANGUAGES,
  useLanguageMultilingual,
  type Language,
} from '../hooks/useLanguageMultilingual';

const LANGUAGE_LABELS: Record<Language, string> = {
  en: 'English',
  hi: 'हिन्दी · Hindi',
  te: 'తెలుగు · Telugu',
  mr: 'मराठी · Marathi',
  ta: 'தமிழ் · Tamil',
  ur: 'اردو · Urdu',
  roman_ur: 'Roman Urdu',
  hinglish: 'Hinglish',
  hyd: 'Hyderabadi Urdu',
};

export default function FloatingNav() {
  const { lang, setLang } = useLanguageMultilingual();
  const { logout, user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const navItems = [
    {
      id: 'home',
      label: lang === 'en' ? 'Home' : 'Home',
      icon: Home,
      action: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
    },
    {
      id: 'paths',
      label: lang === 'en' ? 'Learning Paths' : 'Learning Paths',
      icon: Map,
      action: () => document.getElementById('learning-tracks')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      id: 'curriculum',
      label: lang === 'en' ? 'Lessons' : 'Lessons',
      icon: BookOpen,
      action: () => document.getElementById('what-is-ai')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      id: 'concepts',
      label: lang === 'en' ? 'Concepts' : 'Concepts',
      icon: Layers,
      action: () => document.getElementById('family-tree')?.scrollIntoView({ behavior: 'smooth' }),
    },
  ];

  const languageSelect = (className: string) => (
    <label className={`relative flex items-center ${className}`}>
      <span className="sr-only">Language</span>
      <select
        value={lang}
        onChange={(event) => setLang(event.target.value as Language)}
        className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-white/90 pl-3 pr-9 text-sm font-semibold text-slate-700 shadow-sm outline-none transition-colors hover:border-orange-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/15"
      >
        {SUPPORTED_LANGUAGES.map((code) => (
          <option key={code} value={code}>
            {LANGUAGE_LABELS[code]}
          </option>
        ))}
      </select>
      <svg className="pointer-events-none absolute right-3 h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </label>
  );

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 28 }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          isScrolled
            ? 'border-slate-200/80 bg-white/90 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl'
            : 'border-transparent bg-white/60 backdrop-blur-md'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            aria-label="Clayverse AI home"
          >
            <ClayLogo size={36} />
            <span className="flex flex-col">
              <span className="font-display text-lg font-bold leading-none tracking-tight text-slate-950">Clayverse</span>
              <span className="mt-1 text-[11px] font-medium leading-none text-slate-500">
                {lang === 'en' ? 'AI learning, made simple' : 'AI learning, made simple'}
              </span>
            </span>
          </button>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    item.action();
                    setIsMenuOpen(false);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">{languageSelect('w-[168px]')}</div>

            <div className="hidden xl:block">
              <ThemeToggle />
            </div>

            <button
              type="button"
              onClick={() => document.getElementById('deeper')?.scrollIntoView({ behavior: 'smooth' })}
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-600 shadow-sm transition-colors hover:border-orange-300 hover:text-orange-600 sm:flex"
              aria-label="Search glossary"
            >
              <Search className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            {user && (
              <button
                type="button"
                onClick={logout}
                className="hidden h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-colors hover:bg-red-100 sm:flex"
                aria-label="Log out"
              >
                <LogOut className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            )}

            <div className="hidden lg:block">
              <Button
                variant="primary"
                size="sm"
                onClick={() => document.getElementById('learning-tracks')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {lang === 'en' ? 'Start learning' : 'Start learning'}
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 shadow-sm transition-colors hover:border-orange-300 lg:hidden"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setIsMenuOpen(false)}
              className="absolute inset-0 h-full w-full bg-slate-950/40 backdrop-blur-sm"
            />

            <motion.div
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
                  onClick={() => setIsMenuOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-1 flex-col gap-6 px-6 py-6">
                <div className="space-y-2">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          item.action();
                          setIsMenuOpen(false);
                        }}
                        className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-white">
                          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-400">Language</p>
                  {languageSelect('w-full')}
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 p-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">Appearance</p>
                    <p className="text-xs text-slate-500">Theme and contrast</p>
                  </div>
                  <ThemeToggle />
                </div>

                {user && (
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setIsMenuOpen(false);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Log out
                  </button>
                )}
              </div>

              <div className="border-t border-slate-100 px-6 py-6">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={() => {
                    document.getElementById('what-is-ai')?.scrollIntoView({ behavior: 'smooth' });
                    setIsMenuOpen(false);
                  }}
                >
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  Start first lesson
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
