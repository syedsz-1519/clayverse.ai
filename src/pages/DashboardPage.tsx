import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { usePageSeo } from '../lib/seo';
import { EmptyState, PageHeader } from '../components/ui/PageState';

export default function DashboardPage() {
  usePageSeo({
    title: 'Dashboard',
    description:
      'Your Clayverse learning dashboard: course progress, reading streaks, bookmarks, and interview history.',
    path: '/dashboard',
    noIndex: true,
  });
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Your progress"
        title={user ? `Welcome back, ${user.name}` : 'Your learning dashboard'}
        description="Course progress, reading streaks, bookmarks, and interview history will live here. Accounts are being rebuilt on a secure backend before any progress is stored."
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Lessons completed', value: '—' },
          { label: 'Current streak', value: '—' },
          { label: 'Mock interviews', value: '—' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {stat.label}
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-slate-950">{stat.value}</p>
            <p className="mt-1 text-xs text-slate-400">Waiting for progress sync</p>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <EmptyState
          icon={<LayoutDashboard className="h-6 w-6" aria-hidden="true" />}
          title={user ? 'Progress storage is next' : 'Sign-in is being rebuilt'}
          description={
            user
              ? 'The dashboard shell is ready. Progress, streaks, and interview scores will appear once the Firestore schema and security rules land.'
              : 'Guest browsing works today. Secure email and Google sign-in arrive with the account milestone, after the data model is reviewed.'
          }
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/tracks"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
              >
                Keep learning
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/bookmarks"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-teal-300 hover:text-teal-800"
              >
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
                Bookmarks
              </Link>
            </div>
          }
        />
      </div>
    </div>
  );
}
