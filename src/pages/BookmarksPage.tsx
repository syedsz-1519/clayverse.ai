import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import { usePageSeo } from '../lib/seo';
import { EmptyState, PageHeader } from '../components/ui/PageState';

export default function BookmarksPage() {
  usePageSeo({
    title: 'Bookmarks',
    description: 'Lessons, glossary terms, and practice problems you saved for another pass.',
    path: '/bookmarks',
    noIndex: true,
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Saved for later"
        title="Your bookmarks"
        description="Keep the lessons you want to revisit and the problems you want another attempt at, all in one place."
      />

      <div className="mt-8">
        <EmptyState
          icon={<Bookmark className="h-6 w-6" aria-hidden="true" />}
          title="No bookmarks yet"
          description="Saving articles and problems is part of the account milestone. For now, follow a track in order and the next lesson will always be waiting."
          action={
            <Link
              to="/tracks"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
            >
              Browse tracks
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
      </div>
    </div>
  );
}
