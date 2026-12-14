import { Contrast, MoonStar, Palette, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme, type Theme } from '../hooks/useTheme';

const THEMES: Array<{ id: Theme; label: string; swatch: string; icon: typeof Sun }> = [
  { id: 'sand', label: 'Light', swatch: 'bg-[#F8F7F4]', icon: Sun },
  { id: 'deep-blue', label: 'Ocean', swatch: 'bg-[#0B1120]', icon: MoonStar },
  { id: 'deep-night', label: 'Night', swatch: 'bg-[#09090B]', icon: MoonStar },
  { id: 'red-light', label: 'Rose', swatch: 'bg-[#FAF7F7]', icon: Palette },
];

export default function ThemeToggle() {
  const { theme, setTheme, highContrast, toggleHighContrast } = useTheme();

  const cycleTheme = () => {
    const index = THEMES.findIndex((option) => option.id === theme);
    setTheme(THEMES[(index + 1) % THEMES.length].id);
  };

  return (
    <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white/90 p-1 shadow-sm">
      <motion.button
        type="button"
        onClick={cycleTheme}
        whileTap={{ scale: 0.94 }}
        className="flex h-8 items-center gap-2 rounded-lg px-2.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950"
        aria-label={`Theme: ${theme}. Click to change.`}
        title="Change color theme"
      >
        <span className={`h-3 w-3 rounded-full ring-1 ring-slate-300 ${THEMES.find((option) => option.id === theme)?.swatch}`} />
        <span className="hidden xl:inline">{THEMES.find((option) => option.id === theme)?.label}</span>
      </motion.button>

      <button
        type="button"
        onClick={toggleHighContrast}
        className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
          highContrast ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
        }`}
        aria-label={highContrast ? 'Disable high contrast' : 'Enable high contrast'}
        aria-pressed={highContrast}
        title="Toggle high contrast"
      >
        <Contrast className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
