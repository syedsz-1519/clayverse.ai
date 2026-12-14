import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Clock3,
  Code2,
  Flame,
  Sparkles,
  Timer,
  Trophy,
} from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import { quizModules } from '../data/quizQuestions';

const ARENA_CARDS = [
  { title: 'AI Foundations', subtitle: '12 zero-jargon questions', icon: BrainCircuit, soft: 'bg-[#FFEDE7]', tag: '+120 XP' },
  { title: 'Machine Learning', subtitle: 'Prediction, training, and evaluation', icon: Code2, soft: 'bg-[#F3EEFF]', tag: '+200 XP' },
  { title: 'Generative AI', subtitle: 'LLMs, tokens, and attention', icon: Sparkles, soft: 'bg-[#BEFFDD]', tag: '+180 XP' },
  { title: 'Prompting & RAG', subtitle: 'Grounding and retrieval', icon: Timer, soft: 'bg-[#FFB547]/30', tag: '+150 XP' },
];

export default function PracticePage() {
  usePageTitle('AI Arena', 'Practice AI and machine learning concepts with short interactive quizzes and instant XP feedback.');
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const questions = useMemo(() => {
    const firstModule = quizModules[0];
    return firstModule?.sections?.flatMap((section) => section.questions).slice(0, 10) ?? [];
  }, []);

  if (finished) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-2xl items-center justify-center px-4 py-10">
        <section className="relative w-full rounded-xl border-2 border-[#0B1020] bg-white p-6 text-center shadow-[4px_4px_0_#0B1020] sm:p-8">
          <div className="flex justify-between px-4 text-xl" aria-hidden="true">
            <span className="rotate-12 text-[#FF7A45]">◆</span><span className="text-[#6C5CE7]">●</span><span className="-rotate-12 text-[#2EE6A6]">■</span><span className="text-[#FF7A45]">●</span><span className="rotate-45 text-[#6C5CE7]">◆</span>
          </div>
          <div className="mx-auto mt-5 flex h-20 w-20 items-center justify-center rounded-full border-[8px] border-[#2EE6A6] border-r-[#EFECE4]">
            <span className="font-mono text-2xl font-bold">80%</span>
          </div>
          <p className="mt-5 font-mono text-xs text-[#414658]">// AI ARENA COMPLETE</p>
          <h1 className="mt-2 text-[32px] font-bold leading-[38px]">Arena cleared!</h1>
          <p className="mt-2 text-sm leading-6 text-[#414658]">8 correct · 2 missed · 150 XP earned</p>
          <div className="mt-6 grid grid-cols-3 gap-2">
            <div className="rounded-md border-2 border-[#0B1020] bg-[#F7F5F0] p-3"><p className="font-mono text-xl font-bold">8/10</p><p className="text-xs text-[#414658]">Score</p></div>
            <div className="rounded-md border-2 border-[#0B1020] bg-[#BEFFDD] p-3"><p className="font-mono text-xl font-bold">02:14</p><p className="text-xs text-[#414658]">Time</p></div>
            <div className="rounded-md border-2 border-[#0B1020] bg-[#F3EEFF] p-3"><p className="font-mono text-xl font-bold">+150</p><p className="text-xs text-[#414658]">XP</p></div>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => { setFinished(false); setStarted(false); setSelected(null); }} className="flex-1 rounded-md border-2 border-[#0B1020] bg-[#F7F5F0] px-4 py-3 text-sm font-bold shadow-[3px_3px_0_#0B1020]">Back to Arena</button>
            <button type="button" onClick={() => { setFinished(false); setStarted(true); setSelected(null); }} className="flex-1 rounded-md border-2 border-[#0B1020] bg-[#FF7A45] px-4 py-3 text-sm font-bold shadow-[3px_3px_0_#0B1020]">Retry Quiz</button>
          </div>
        </section>
      </div>
    );
  }

  if (started) {
    const question = questions[0];
    const rawOptions = question?.options?.en;
    const options = Array.isArray(rawOptions)
      ? rawOptions
      : ['A model memorizes every answer', 'A model learns patterns from examples', 'A model always knows facts', 'A model can replace all humans'];
    return (
      <div className="mx-auto flex min-h-[calc(100vh-64px)] w-full max-w-4xl flex-col gap-6 px-4 py-8 sm:px-6">
        <header className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setStarted(false)}
            className="rounded-md border-2 border-[#0B1020] bg-white px-3 py-2 text-sm font-bold shadow-[3px_3px_0_#0B1020]"
          >
            Exit Arena
          </button>
          <div className="flex-1">
            <div className="mb-1 flex items-center justify-between font-mono text-xs text-[#414658]">
              <span>QUESTION 1 OF {Math.max(questions.length, 10)}</span>
              <span className="rounded-sm border border-[#0B1020] bg-[#BEFFDD] px-2 py-1 text-[#003825]">+150 XP</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full border-2 border-[#0B1020] bg-white">
              <div className="h-full w-[10%] border-r-2 border-[#0B1020] bg-[#2EE6A6]" />
            </div>
          </div>
          <span className="hidden items-center gap-2 rounded-full border-2 border-[#0B1020] bg-[#FFEDE7] px-4 py-2 font-mono text-sm sm:flex">
            <Clock3 className="h-4 w-4 text-[#FF7A45]" aria-hidden="true" />
            00:24
          </span>
        </header>

        <main className="flex flex-1 flex-col justify-center">
          <section className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020] sm:p-8">
            <span className="rounded-sm border border-[#0B1020] bg-[#F3EEFF] px-3 py-1 font-mono text-xs text-[#2900A0]">
              // AI foundations
            </span>
            <h1 className="mt-4 text-2xl font-bold leading-[32px] tracking-[-0.015em] text-[#0B1020]">
              {question?.text?.en ?? 'What does machine learning learn from examples?'}
            </h1>

            <div className="mt-6 grid gap-3">
              {options.map((option, index) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelected(index)}
                  className={`flex items-center justify-between rounded-lg border-2 border-[#0B1020] px-4 py-4 text-left text-sm font-semibold shadow-[3px_3px_0_#0B1020] transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#0B1020] ${
                    selected === index
                      ? 'bg-[#BEFFDD] text-[#003825]'
                      : 'bg-white text-[#0B1020] hover:bg-[#F7F5F0]'
                  }`}
                >
                  <span><strong className="mr-2 font-mono">{String.fromCharCode(65 + index)}.</strong>{option}</span>
                  {selected === index ? <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" /> : null}
                </button>
              ))}
            </div>
          </section>

          {selected !== null ? (
            <section className="mt-5 flex items-center justify-between rounded-lg border-2 border-[#0B1020] bg-[#BEFFDD] p-4 shadow-[4px_4px_0_#0B1020]">
              <div>
                <p className="font-mono text-xs text-[#003825]">// CLAY'S FEEDBACK</p>
                <p className="mt-1 text-sm font-bold text-[#003825]">Nice choice — explain why before moving on.</p>
              </div>
              <button
                type="button"
                onClick={() => setFinished(true)}
                className="rounded-md border-2 border-[#0B1020] bg-[#FF7A45] px-4 py-2 text-sm font-bold shadow-[3px_3px_0_#0B1020]"
              >
                Finish Quiz
              </button>
            </section>
          ) : null}
        </main>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#414658]">$ arena practice</p>
          <h1 className="mt-2 text-[32px] font-bold leading-[38px] tracking-[-0.02em] text-[#0B1020] sm:text-[44px] sm:leading-[52px]">Choose your challenge</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#414658]">Fast quizzes, immediate feedback, and XP for clear explanations.</p>
        </div>
        <div className="flex gap-2">
          <span className="rounded-sm border-2 border-[#0B1020] bg-[#BEFFDD] px-3 py-2 font-mono text-xs font-bold">🔥 7 day streak</span>
          <span className="rounded-sm border-2 border-[#0B1020] bg-[#F3EEFF] px-3 py-2 font-mono text-xs font-bold">⭐ 1,240 XP</span>
        </div>
      </header>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {ARENA_CARDS.map((arena) => {
          const Icon = arena.icon;
          return (
            <article key={arena.title} className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5">
              <div className="flex items-start justify-between">
                <span className={`flex h-12 w-12 items-center justify-center rounded-md border-2 border-[#0B1020] ${arena.soft}`}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="rounded-sm border border-[#0B1020] bg-[#BEFFDD] px-2 py-1 font-mono text-xs">{arena.tag}</span>
              </div>
              <h2 className="mt-5 text-xl font-bold">{arena.title}</h2>
              <p className="mt-1 text-sm text-[#414658]">{arena.subtitle}</p>
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md border-2 border-[#0B1020] bg-[#6C5CE7] px-4 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#0B1020] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#0B1020]"
              >
                Start quiz
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>

      <section className="mt-6 grid gap-5 md:grid-cols-3">
        {[
          { label: 'Quizzes completed', value: '18', icon: CheckCircle2 },
          { label: 'Best streak', value: '12', icon: Flame },
          { label: 'Arena rank', value: 'Top 18%', icon: Trophy },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="flex items-center gap-3 rounded-lg border-2 border-[#0B1020] bg-white p-4 shadow-[3px_3px_0_#0B1020]">
              <Icon className="h-5 w-5 text-[#6C5CE7]" aria-hidden="true" />
              <div>
                <p className="font-mono text-lg font-bold">{stat.value}</p>
                <p className="text-xs text-[#414658]">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </section>

      <div className="mt-6">
        <Link to="/tracks" className="inline-flex items-center gap-2 text-sm font-bold underline decoration-2 underline-offset-4">
          Revise a track first
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
