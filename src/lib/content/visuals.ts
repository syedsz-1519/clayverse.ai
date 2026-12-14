import { Bot, Brain, Sparkles, type LucideIcon } from 'lucide-react';
import type { TrackAccent, TrackIcon } from './types';

export const TRACK_ICONS: Record<TrackIcon, LucideIcon> = {
  sparkles: Sparkles,
  brain: Brain,
  bot: Bot,
};

export const TRACK_ACCENTS: Record<
  TrackAccent,
  { gradient: string; badge: string; text: string; hoverBorder: string; soft: string }
> = {
  teal: {
    gradient: 'from-teal-500 to-emerald-600',
    badge: 'bg-teal-50 text-teal-700 ring-teal-200',
    text: 'text-teal-700',
    hoverBorder: 'hover:border-teal-300',
    soft: 'bg-teal-50',
  },
  emerald: {
    gradient: 'from-emerald-500 to-green-600',
    badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    text: 'text-emerald-700',
    hoverBorder: 'hover:border-emerald-300',
    soft: 'bg-emerald-50',
  },
  cyan: {
    gradient: 'from-cyan-500 to-sky-600',
    badge: 'bg-cyan-50 text-cyan-700 ring-cyan-200',
    text: 'text-cyan-700',
    hoverBorder: 'hover:border-cyan-300',
    soft: 'bg-cyan-50',
  },
};
