import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Flame,
  LayoutDashboard,
  MessageSquareText,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { usePageSeo } from '../lib/seo';

export default function DashboardPage() {
  usePageSeo({
    title: 'Dashboard',
    description:
      'Your Clayverse learning dashboard: course progress, reading streaks, bookmarks, and interview history.',
    path: '/dashboard',
    noIndex: true,
  });
  const { user } = useAuth();

  const heatmap = [1, 2, 3, 0, 4, 2, 1, 0, 3, 5, 4, 2, 1, 3, 0, 2, 4, 5, 3, 1, 2, 0, 4, 3, 5, 2, 1, 4];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#414658]">Your learning space</p>
        <h1 className="mt-1 text-[32px] font-bold leading-[38px] tracking-[-0.02em] text-[#0B1020] sm:text-[44px] sm:leading-[52px]">
          {user ? `Namaste, ${user.name}` : 'Namaste, learner'}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#414658]">
          One focused block at a time. Your progress, streak, and saved lessons live here.
        </p>
      </header>

      <div className="grid gap-5 lg:grid-cols-12">
        <section className="lg:col-span-8">
          <div className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020]">
            <div className="flex items-center justify-between border-b-2 border-[#EFECE4] pb-4">
              <div>
                <p className="font-mono text-xs uppercase text-[#414658]">Last 28 days</p>
                <h2 className="mt-1 text-xl font-bold text-[#0B1020]">Learning activity</h2>
              </div>
              <span className="rounded-full border-2 border-[#0B1020] bg-[#BEFFDD] px-3 py-1 font-mono text-xs font-bold text-[#003825]">
                7 day streak
              </span>
            </div>

            <div className="mt-5 grid grid-cols-7 gap-2" aria-label="Learning activity heatmap">
              {heatmap.map((level, index) => (
                <span
                  key={index}
                  className={`aspect-square rounded-sm border border-[#0B1020]/40 ${
                    level === 0
                      ? 'bg-[#EFECE4]' 
                      : level <= 2
                        ? 'bg-[#BEFFDD]/50'
                        : level <= 4
                          ? 'bg-[#2EE6A6]'
                          : 'bg-[#0B1020]' 
                  }`}
                  title={`${level} lessons`}
                />
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-[#414658]">
              <span>Less</span>
              <div className="flex gap-1">
                {[0, 1, 3, 5].map((level) => (
                  <span
                    key={level}
                    className={`h-3 w-3 rounded-sm border border-[#0B1020]/30 ${
                      level === 0 ? 'bg-[#EFECE4]' : level === 1 ? 'bg-[#BEFFDD]' : level === 3 ? 'bg-[#2EE6A6]' : 'bg-[#0B1020]' 
                    }`}
                  />
                ))}
              </div>
              <span>More</span>
            </div>
          </div>

          <div className="mt-5 rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020]">
            <div className="flex items-end justify-between">
              <div>
                <p className="font-mono text-xs uppercase text-[#414658]">Continue learning</p>
                <h2 className="mt-1 text-xl font-bold">Tracks in progress</h2>
              </div>
              <Link to="/tracks" className="text-xs font-bold underline decoration-2 underline-offset-4">View all</Link>
            </div>

            <div className="mt-4 space-y-3">
              {[
                { title: 'AI Foundations', subtitle: 'Pattern Recognition', progress: 68, color: 'bg-[#FF7A45]' },
                { title: 'Machine Learning', subtitle: 'Supervised vs Unsupervised', progress: 42, color: 'bg-[#6C5CE7]' },
                { title: 'Generative AI', subtitle: 'How LLMs Work', progress: 24, color: 'bg-[#2EE6A6]' },
              ].map((course) => (
                <Link
                  key={course.title}
                  to="/tracks"
                  className="flex items-center gap-4 rounded-lg border-2 border-[#0B1020] bg-[#F7F5F0] p-3 transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                >
                  <span className={`h-10 w-10 shrink-0 rounded-md border-2 border-[#0B1020] ${course.color}`} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-[#0B1020]">{course.title}</span>
                    <span className="block truncate text-xs text-[#414658]">{course.subtitle}</span>
                  </span>
                  <span className="w-20">
                    <span className="block text-right font-mono text-xs">{course.progress}%</span>
                    <span className="mt-1 block h-2 overflow-hidden rounded-full border border-[#0B1020] bg-white">
                      <span className="block h-full bg-[#2EE6A6]" style={{ width: `${course.progress}%` }} />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-5 lg:col-span-4">
          <div className="rounded-lg border-2 border-[#0B1020] bg-[#FF7A45] p-5 shadow-[4px_4px_0_#0B1020]">
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-md border-2 border-[#0B1020] bg-white">
                <Flame className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs">// weekly streak</span>
            </div>
            <p className="mt-5 font-mono text-4xl font-bold">7</p>
            <p className="mt-1 text-sm font-bold">days in a row</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'XP', value: '1,240', icon: Sparkles, soft: 'bg-[#BEFFDD]' },
              { label: 'Badges', value: '12', icon: Trophy, soft: 'bg-[#F3EEFF]' },
              { label: 'Saved', value: '8', icon: Bookmark, soft: 'bg-[#FFEDE7]' },
              { label: 'Interviews', value: '—', icon: MessageSquareText, soft: 'bg-[#F7F5F0]' },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className={`rounded-lg border-2 border-[#0B1020] p-4 ${stat.soft} shadow-[3px_3px_0_#0B1020]`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  <p className="mt-3 font-mono text-xl font-bold">{stat.value}</p>
                  <p className="mt-1 text-xs text-[#414658]">{stat.label}</p>
                </div>
              );
            })}
          </div>

          <Link
            to="/interview"
            className="flex items-center justify-between rounded-lg border-2 border-[#0B1020] bg-[#6C5CE7] p-5 text-white shadow-[4px_4px_0_#0B1020] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            <span>
              <span className="block font-mono text-xs">// daily practice</span>
              <span className="mt-1 block text-lg font-bold">Try a mock interview</span>
            </span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
