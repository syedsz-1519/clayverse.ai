import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BrainCircuit, Code2, FileText, MessagesSquare, ShieldCheck, Sparkles } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';
import ClayAvatar from '../components/ClayAvatar';
import ClayInterviewVideoCall from '../components/ClayInterviewVideoCall';
import { useLanguageMultilingual } from '../hooks/useLanguageMultilingual';

const MODES = [
  { icon: BrainCircuit, title: 'Technical Q&A', description: 'Concept questions on ML theory, LLMs, RAG, and prompting.', soft: 'bg-[#F3EEFF]' },
  { icon: Code2, title: 'Coding round', description: 'Explain approach, complexity, edge cases, and tradeoffs.', soft: 'bg-[#BEFFDD]' },
  { icon: MessagesSquare, title: 'HR & behavioural', description: 'STAR-method coaching for teamwork and ambiguous projects.', soft: 'bg-[#FFEDE7]' },
  { icon: FileText, title: 'Resume deep dive', description: 'Clay asks about the projects and decisions you actually listed.', soft: 'bg-[#FFB547]/30' },
];

export default function InterviewPage() {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const { lang } = useLanguageMultilingual();
  usePageTitle('Clay mock interviewer', 'Practise technical, coding, HR, and resume interviews with Clay — a patient AI coach.');

  if (finished) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between">
          <Link to="/interview" onClick={() => setFinished(false)} className="rounded-md border-2 border-[#0B1020] bg-white px-3 py-2 text-sm font-bold shadow-[3px_3px_0_#0B1020]">Back</Link>
          <span className="rounded-sm border border-[#0B1020] bg-[#BEFFDD] px-2 py-1 font-mono text-xs">Session score · 78%</span>
        </header>
        <section className="mt-6 grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-5">
            <article className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020]">
              <p className="font-mono text-xs text-[#414658]">// OVERALL FEEDBACK</p>
              <h1 className="mt-2 text-[32px] font-bold">Strong structure. Sharpen the examples.</h1>
              <p className="mt-2 text-sm leading-6 text-[#414658]">You explained the ML tradeoffs clearly, but the answers need more concrete metrics and a stronger STAR result.</p>
            </article>
            {[
              ['Technical depth', 82], ['Communication', 74], ['Problem solving', 68], ['Confidence', 88],
            ].map(([label, score]) => (
              <div key={String(label)} className="rounded-lg border-2 border-[#0B1020] bg-white p-4 shadow-[3px_3px_0_#0B1020]">
                <div className="flex items-center justify-between"><p className="font-bold">{label}</p><p className="font-mono text-sm">{score}%</p></div>
                <div className="mt-2 h-3 overflow-hidden rounded-full border-2 border-[#0B1020] bg-[#EFECE4]"><div className="h-full bg-[#2EE6A6]" style={{ width: `${score}%` }} /></div>
              </div>
            ))}
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-lg border-2 border-[#0B1020] bg-[#F3EEFF] p-5 shadow-[4px_4px_0_#0B1020]">
              <ClayAvatar size={64} />
              <h2 className="mt-4 text-xl font-bold">Clay's next move</h2>
              <p className="mt-2 text-sm leading-6 text-[#414658]">Repeat one answer using Situation → Task → Action → Result, then add one number.</p>
            </div>
          </aside>
        </section>
      </div>
    );
  }

  if (started) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-64px)] w-full max-w-4xl flex-col gap-6 px-4 py-8">
        <header className="flex items-center justify-between gap-3">
          <button type="button" onClick={() => setStarted(false)} className="rounded-md border-2 border-[#0B1020] bg-white px-3 py-2 text-sm font-bold shadow-[3px_3px_0_#0B1020]">Exit</button>
          <div className="flex-1"><div className="flex justify-between font-mono text-xs"><span>QUESTION 3 OF 5</span><span>02:18</span></div><div className="mt-1 h-3 overflow-hidden rounded-full border-2 border-[#0B1020]"><div className="h-full w-[60%] bg-[#2EE6A6]" /></div></div>
        </header>
        <ClayInterviewVideoCall lang={lang} autoStart />
      <main className="flex flex-1 flex-col justify-center gap-5">
          <section className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020] sm:p-8">
            <div className="flex items-center gap-3"><ClayAvatar size={56} /><div><p className="font-mono text-xs text-[#414658]">CLAY · TECHNICAL</p><p className="font-bold">Question 3</p></div></div>
            <h1 className="mt-5 text-2xl font-bold">Explain overfitting and how you would detect it.</h1>
            <textarea placeholder="Structure your answer: definition, detection, mitigation..." className="mt-5 min-h-36 w-full rounded-md border-2 border-[#0B1020] bg-[#F7F5F0] p-4 text-sm outline-none" />
          </section>
          <button type="button" onClick={() => setFinished(true)} className="ml-auto rounded-md border-2 border-[#0B1020] bg-[#FF7A45] px-5 py-3 text-sm font-bold shadow-[3px_3px_0_#0B1020]">Submit answer</button>
        </main>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="grid items-center gap-6 rounded-lg border-2 border-[#0B1020] bg-[#F3EEFF] p-5 shadow-[4px_4px_0_#0B1020] sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B1020] bg-white px-3 py-1 font-mono text-xs font-bold text-[#2900A0]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            // mock interview lab
          </div>
          <h1 className="mt-4 text-[32px] font-bold leading-[38px] tracking-[-0.02em] text-[#0B1020] sm:text-[44px] sm:leading-[52px]">
            Practise with Clay
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#414658] sm:text-base">
            Choose a role and round. Clay asks one question at a time, listens to your answer, and tells you exactly what was missing.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="inline-flex items-center gap-2 rounded-md border-2 border-[#0B1020] bg-[#FF7A45] px-5 py-3 text-sm font-bold text-[#0B1020] shadow-[3px_3px_0_#0B1020] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#0B1020]"
            >
              Start interview
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="inline-flex items-center gap-2 rounded-md border-2 border-[#0B1020] bg-white px-4 py-3 text-xs font-bold">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Voice answers are optional
            </span>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-4">
          <div className="flex h-32 w-32 items-center justify-center rounded-full border-2 border-[#0B1020] bg-white shadow-[6px_6px_0_#0B1020]">
            <ClayAvatar size={80} />
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MODES.map((mode) => {
          const Icon = mode.icon;
          return (
            <article key={mode.title} className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5">
              <span className={`flex h-11 w-11 items-center justify-center rounded-md border-2 border-[#0B1020] ${mode.soft}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-base font-bold">{mode.title}</h2>
              <p className="mt-1 text-sm leading-6 text-[#414658]">{mode.description}</p>
            </article>
          );
        })}
      </section>

      <section className="mt-6 rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020]">
        <div className="grid gap-5 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="font-mono text-xs uppercase text-[#414658]">Session setup</p>
            <h2 className="mt-1 text-xl font-bold">Before you begin</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {['AI Engineer', 'Data Scientist', 'ML Systems'].map((role) => (
                <button key={role} type="button" className="rounded-md border-2 border-[#0B1020] bg-[#F7F5F0] px-3 py-3 text-left text-sm font-bold hover:bg-[#FFEDE7]">
                  {role}
                </button>
              ))}
            </div>
          </div>
          <aside className="rounded-lg border-2 border-[#0B1020] bg-[#BEFFDD] p-4 md:col-span-4">
            <p className="font-mono text-xs text-[#003825]">// preparation status</p>
            <p className="mt-2 text-sm font-bold text-[#003825]">Backend integration is the next milestone.</p>
            <p className="mt-1 text-xs leading-5 text-[#003825]">Use tracks and Arena until server-side interview sessions are secured.</p>
          </aside>
        </div>
      </section>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/practice" className="inline-flex items-center gap-2 rounded-md border-2 border-[#0B1020] bg-white px-4 py-2.5 text-sm font-bold shadow-[3px_3px_0_#0B1020]">
          See AI Arena
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-md border-2 border-[#0B1020] bg-[#F7F5F0] px-4 py-2.5 text-sm font-bold">
          Dashboard
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
