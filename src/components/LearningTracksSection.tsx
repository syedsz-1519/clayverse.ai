import { ArrowRight, CheckCircle2, Clock3, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { learningTracks } from '../data/learningTracks';
import SectionShell from './SectionShell';

interface LearningTracksSectionProps {
  onSelect?: (targetId: string) => void;
}

export default function LearningTracksSection({ onSelect }: LearningTracksSectionProps) {
  const scrollTo = (targetId: string) => {
    if (onSelect) {
      onSelect(targetId);
      return;
    }
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <SectionShell
      id="learning-tracks"
      eyebrow="Your learning map"
      title={
        <>
          Six focused paths. <span className="text-slate-400">One clear route in.</span>
        </>
      }
      description="Pick the path that matches your curiosity. Each one is short, visual, and designed for complete beginners."
      tone="mist"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {learningTracks.map((track, index) => {
          const Icon = track.icon;
          return (
            <motion.article
              key={track.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -5 }}
              className="group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/[0.07]"
            >
              <div className={`absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br ${track.gradient} opacity-[0.07] blur-2xl transition-opacity duration-300 group-hover:opacity-[0.14]`} />

              <div className="relative">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${track.gradient} text-white shadow-lg`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] font-bold tracking-widest text-slate-400">{track.number}</span>
                </div>

                <h3 className="font-display text-xl font-bold tracking-tight text-slate-950">{track.title}</h3>
                <p className="mt-1 text-sm font-semibold text-orange-600">{track.subtitle}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{track.description}</p>
              </div>

              <div className="relative mt-6">
                <ul className="mb-5 flex flex-wrap gap-2">
                  {track.outcomes.map((outcome) => (
                    <li key={outcome} className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/70">
                      <CheckCircle2 className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                      {outcome}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                    {track.duration}
                    <span className="mx-1 h-1 w-1 rounded-full bg-slate-300" />
                    {track.level}
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollTo(track.targetId)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition-transform duration-200 group-hover:scale-110 group-hover:bg-orange-600"
                    aria-label={`Open ${track.title}`}
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="mt-10 flex flex-col items-center justify-between gap-5 rounded-3xl border border-slate-200 bg-white px-6 py-6 shadow-sm sm:flex-row sm:px-8"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
            <Play className="h-5 w-5" fill="currentColor" aria-hidden="true" />
          </div>
          <div>
            <p className="font-display text-base font-bold text-slate-950">Not sure where to begin?</p>
            <p className="mt-0.5 text-sm text-slate-600">Start with the first lesson—no signup, no prerequisites, no jargon.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => scrollTo('what-is-ai')}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition-colors hover:bg-orange-600"
        >
          Start lesson 01
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </motion.div>
    </SectionShell>
  );
}
