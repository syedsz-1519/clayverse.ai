import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Trophy } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { usePageSeo } from '../lib/seo';
import ClayAvatar from '../components/ClayAvatar';

export default function DashboardPage() {
  usePageSeo({
    title: 'Dashboard',
    description: 'Your Clayverse learning dashboard: course progress, reading streaks, bookmarks, and interview history.',
    path: '/dashboard',
    noIndex: true,
  });
  const { user } = useAuth();

  const weeks = [
    [1, 2, 2, 1, 3, 1, 2], [3, 2, 1, 3, 4, 2, 1], [1, 3, 3, 2, 1, 2, 3],
    [2, 4, 3, 1, 2, 3, 1], [3, 2, 1, 2, 3, 4, 2], [1, 2, 3, 3, 1, 2, 3],
    [2, 3, 4, 2, 1, 3, 2], [3, 1, 2, 3, 3, 1, 4], [2, 3, 2, 1, 3, 3, 2],
    [1, 2, 3, 4, 3, 2, 3], [2, 3, 3, 4, 3, 3, 4], [3, 4, 3, 3, 4, 1, 1],
  ];
  const heatColor = ['bg-[#EFECE4]', 'bg-[#BEFFDD]', 'bg-[#2EE6A6]', 'bg-[#FF7A45]', 'bg-[#0B1020]'];

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <section className="flex flex-col gap-5 rounded-lg border-2 border-[#0B1020] bg-[#F3EEFF] p-5 shadow-[4px_4px_0_#0B1020] sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <ClayAvatar size={72} />
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-sm border border-[#0B1020] bg-white px-2 py-1 font-mono text-[11px]">WELCOME BACK</span>
              <span className="rounded-sm border border-[#0B1020] bg-[#BEFFDD] px-2 py-1 font-mono text-[11px] text-[#003825]">12-DAY STREAK</span>
            </div>
            <h1 className="mt-3 text-[28px] font-bold leading-[34px] tracking-[-0.02em] sm:text-[32px] sm:leading-[38px]">
              Namaste {user?.name?.split(' ')[0] ?? 'learner'}! Ready for today&apos;s AI sprint?
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#414658]">
              You&apos;re 2 lessons away from your weekly goal and unlocking the Gradient Guru badge.
            </p>
          </div>
        </div>
        <Link
          to="/tracks/machine-learning"
          className="shrink-0 rounded-full border-2 border-[#0B1020] bg-[#FF7A45] px-5 py-3 text-center text-sm font-bold shadow-[3px_3px_0_#0B1020]"
        >
          Resume ML Track
        </Link>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <section className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[24px] font-bold tracking-[-0.01em]">Learning Activity</h2>
                <p className="mt-1 text-sm text-[#414658]">84 lessons &amp; quizzes completed in the last 12 weeks</p>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#414658]">
                <span>Less</span>
                {heatColor.map((color) => <span key={color} className={`h-3.5 w-3.5 rounded-sm border border-[#0B1020] ${color}`} />)}
                <span>More</span>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-12 gap-2" role="img" aria-label="12-week learning streak heatmap">
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="grid grid-rows-7 gap-1">
                  {week.map((level, dayIndex) => (
                    <span key={dayIndex} className={`h-3.5 rounded-sm border border-[#0B1020] ${heatColor[level]}`} />
                  ))}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-[24px] font-bold tracking-[-0.01em]">Tracks in Progress</h2>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              {[
                { title: 'Machine Learning', meta: '12 / 18 chapters', progress: 67, next: 'Next: Decision Trees & Random Forests', bg: 'bg-[#FF7A45]' },
                { title: 'Generative AI & LLMs', meta: '4 / 14 chapters', progress: 29, next: 'Next: Attention & Tokenization', bg: 'bg-[#F3EEFF]' },
              ].map((track) => (
                <article key={track.title} className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-sm border border-[#0B1020] bg-[#FFEDE7] px-2 py-1 font-mono text-[11px]">{track.meta}</span>
                    <span className="font-mono text-[11px]">{track.progress}%</span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{track.title}</h3>
                  <p className="mt-1 text-sm text-[#414658]">{track.next}</p>
                  <div className="mt-5 h-3 overflow-hidden rounded-full border-2 border-[#0B1020] bg-[#EFECE4]">
                    <div className="h-full bg-[#2EE6A6]" style={{ width: `${track.progress}%` }} />
                  </div>
                  <Link to="/tracks" className={`mt-4 flex w-full items-center justify-center rounded-md border-2 border-[#0B1020] px-4 py-2 text-sm font-bold shadow-[3px_3px_0_#0B1020] ${track.bg}`}>
                    Continue Track
                  </Link>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020]">
            <div className="flex items-center justify-between">
              <h2 className="text-[24px] font-bold">Per-Language Progress</h2>
              <span className="font-mono text-[11px] text-[#414658]">4 active scripts</span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                ['Hinglish', '24 lessons', '80%', 'bg-[#FF7A45]'],
                ['हिन्दी (Hindi)', '14 lessons', '50%', 'bg-[#2EE6A6]'],
                ['తెలుగు (Telugu)', '6 lessons', '25%', 'bg-[#6C5CE7]'],
                ['اردو (Urdu)', '4 lessons', '20%', 'bg-[#FF7A45]'],
              ].map(([name, count, width, color]) => (
                <div key={name} className="rounded-md border-2 border-[#0B1020] bg-[#F7F5F0] p-3">
                  <div className="flex items-center justify-between text-sm"><span className="font-bold">{name}</span><span className="font-mono text-[11px]">{count}</span></div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full border border-[#0B1020] bg-white"><div className={`h-full ${color}`} style={{ width }} /></div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-5 lg:col-span-4">
          <section className="rounded-lg border-2 border-[#0B1020] bg-white p-5 text-center shadow-[4px_4px_0_#0B1020]">
            <h2 className="text-lg font-bold">Weekly Goal</h2>
            <div className="mx-auto mt-4 flex h-32 w-32 items-center justify-center rounded-full border-[10px] border-[#2EE6A6] border-r-[#EFECE4]">
              <div><p className="font-mono text-3xl font-bold">80%</p><p className="text-xs text-[#414658]">4 / 5 lessons</p></div>
            </div>
            <p className="mt-3 text-sm text-[#414658]">1 lesson to keep your 12-day streak alive.</p>
          </section>

          <section className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020]">
            <div className="flex items-center justify-between"><h2 className="text-lg font-bold">Badges</h2><Trophy className="h-5 w-5" /></div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {['Foundations', 'Quiz Hero', 'Streak'].map((badge, index) => (
                <div key={badge} className="rounded-md border-2 border-[#0B1020] bg-[#F7F5F0] p-2 text-center">
                  <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0B1020] bg-[#BEFFDD]">{index === 0 ? 'F' : index === 1 ? 'Q' : '★'}</span>
                  <p className="mt-2 text-[10px] font-bold">{badge}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border-2 border-[#0B1020] bg-[#FFEDE7] p-5 shadow-[4px_4px_0_#0B1020]">
            <div className="flex items-center gap-2"><Bookmark className="h-5 w-5" /><h2 className="text-lg font-bold">Saved Resources</h2></div>
            <p className="mt-2 text-sm text-[#414658]">8 articles and 3 resources saved.</p>
            <Link to="/bookmarks" className="mt-4 inline-flex items-center gap-2 text-sm font-bold underline decoration-2 underline-offset-4">Open bookmarks <ArrowRight className="h-4 w-4" /></Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
