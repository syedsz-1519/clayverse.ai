import { Link } from 'react-router-dom';
import { ArrowRight, LockKeyhole, ShieldCheck } from 'lucide-react';
import { usePageSeo } from '../lib/seo';
import { PageHeader } from '../components/ui/PageState';

export default function LoginPage() {
  usePageSeo({
    title: 'Sign in',
    description:
      'Clayverse accounts are being rebuilt on Firebase Auth with a reviewed Firestore data model.',
    path: '/login',
    noIndex: true,
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Accounts"
        title="Sign in, without the rough edges"
        description="Email and Google sign-in are being rebuilt on Firebase Auth with a reviewed Firestore data model. The old local-storage login is intentionally not exposed."
      />

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
            <LockKeyhole className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-lg font-bold text-slate-950">
            What accounts will unlock
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
            <li>• Course progress and reading streaks</li>
            <li>• Article and problem bookmarks</li>
            <li>• Saved Clay interview history and scorecards</li>
            <li>• Language-specific progress</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-lg font-bold text-slate-950">
            Browse as a guest today
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Every article, glossary entry, and resource is open without an account. Your place is
            not saved yet, but nothing is locked behind a sign-up wall.
          </p>
          <Link
            to="/tracks"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
          >
            Continue as guest
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
