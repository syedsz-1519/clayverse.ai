import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Code2,
  FileText,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageHeader } from '../components/ui/PageState';

const MODES = [
  {
    icon: BrainCircuit,
    title: 'Technical Q&A',
    description:
      'Concept questions on ML theory, LLMs, RAG, and prompting, with adaptive follow-ups based on your answer.',
  },
  {
    icon: Code2,
    title: 'Coding round',
    description:
      'DSA and ML-flavoured coding prompts. Explain your approach first, then discuss complexity and edge cases.',
  },
  {
    icon: MessagesSquare,
    title: 'HR & behavioural',
    description:
      'STAR-method coaching for teamwork, conflict, ownership, and ambiguous projects — with a model answer after each response.',
  },
  {
    icon: FileText,
    title: 'Resume deep dive',
    description:
      'Paste your resume text and Clay asks about the projects, metrics, and decisions you actually listed.',
  },
];

export default function InterviewPage() {
  usePageTitle('Clay mock interviewer', 'Practise technical, coding, HR, and resume interviews with Clay — a patient AI coach that gives feedback after every answer.');

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-teal-100 bg-gradient-to-br from-teal-50 via-emerald-50/60 to-cyan-50 p-6 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-teal-700 ring-1 ring-teal-200">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Flagship feature
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Practise interviews with Clay
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base">
              Clay is the patient interviewer who asks one question at a time, listens to your
              answer, and tells you exactly what was missing. Choose a role, a difficulty, and a
              round — then rehearse until the real interview feels routine.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                to="/tracks"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
              >
                Build the fundamentals first
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-900">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Voice answers are optional
              </span>
            </div>
          </div>

          <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-white/80 shadow-lg ring-1 ring-teal-200">
            <Bot className="h-14 w-14 text-teal-700" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="font-display text-xl font-bold text-slate-950">Four rounds, one coach</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {MODES.map((mode) => {
            const Icon = mode.icon;
            return (
              <article
                key={mode.title}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 font-semibold text-slate-900">{mode.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{mode.description}</p>
              </article>
            );
          })}
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-slate-950">Where this stands</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
          The interviewer UI and question bank already exist in the codebase. The live version is
          waiting on the secured backend: server-side LLM calls, validated scorecards, and saved
          history. Until then, use the tracks to build the knowledge Clay will test.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/practice"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-teal-300 hover:text-teal-800"
          >
            See practice plans
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-teal-300 hover:text-teal-800"
          >
            Dashboard
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
