import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Code2, Globe2, HeartHandshake, Sparkles } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageHeader } from '../components/ui/PageState';

const PRINCIPLES = [
  {
    icon: BookOpen,
    title: 'Plain language first',
    description:
      'Every concept starts with an analogy and a concrete example. Mathematics is added when it helps, never as a gate.',
  },
  {
    icon: Globe2,
    title: 'Your language, not a translation afterthought',
    description:
      'The interface supports eight languages, including RTL Urdu. Articles fall back to English when a translation is still being written, and the fallback is always visible.',
  },
  {
    icon: HeartHandshake,
    title: 'Free and honest',
    description:
      'No paywall on the learning path. No fake urgency. When something is still being built, the page says so instead of pretending.',
  },
  {
    icon: Sparkles,
    title: 'Practice over performance',
    description:
      'Reading is the start, not the finish. Quizzes, practice problems, and the Clay interviewer exist to make knowledge usable under pressure.',
  },
];

export default function AboutPage() {
  usePageTitle('About', 'Why Clayverse exists: free, plain-language AI education in eight languages, with honest empty states and practice over performance.');

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="About"
        title="AI education that respects your time"
        description="Clayverse is a free learning platform for artificial intelligence, machine learning, and generative systems. It is built for people who want the real idea, not a vocabulary test."
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {PRINCIPLES.map((principle) => {
          const Icon = principle.icon;
          return (
            <article
              key={principle.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-950">
                {principle.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{principle.description}</p>
            </article>
          );
        })}
      </div>

      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-slate-950">How the platform is built</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <Code2 className="h-4 w-4 text-teal-600" aria-hidden="true" />
              Content system
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-slate-600">
              Lessons are Markdown files in <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">src/content</code>,
              organised by language, track, and course. Track metadata is typed, and articles are
              loaded at build time so pages stay fast.
            </p>
          </div>
          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <Sparkles className="h-4 w-4 text-teal-600" aria-hidden="true" />
              Stack
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-slate-600">
              React, TypeScript, Vite, Tailwind CSS, Motion, and an Express API for AI features.
              User accounts and progress will use Firebase Auth and Firestore with reviewed
              security rules.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-teal-100 bg-teal-50/60 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-lg font-bold text-teal-950">Start with one track</h2>
          <p className="mt-1 text-sm text-teal-900/80">
            Fifteen minutes a day is enough to make progress feel real.
          </p>
        </div>
        <Link
          to="/tracks"
          className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
        >
          Choose a track
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <p className="mt-8 text-xs leading-5 text-slate-400">
        Clayverse is an independent, open-source project. It is not affiliated with any commercial
        AI company, and all third-party resources are linked to their original source.
      </p>
    </div>
  );
}
