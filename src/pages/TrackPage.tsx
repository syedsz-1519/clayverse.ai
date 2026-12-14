import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Clock3, GraduationCap, Layers } from 'lucide-react';
import { useLanguageMultilingual } from '../hooks/useLanguageMultilingual';
import { usePageSeo } from '../lib/seo';
import { getTrack } from '../lib/content/loader';
import { TRACK_ACCENTS, TRACK_ICONS } from '../lib/content/visuals';
import { EmptyState } from '../components/ui/PageState';

export default function TrackPage() {
  const { trackSlug = '' } = useParams();
  const { lang } = useLanguageMultilingual();
  const track = useMemo(() => getTrack(trackSlug, lang), [trackSlug, lang]);
  usePageSeo({
    title: track ? track.title : 'Track not found',
    description: track?.description,
    path: track ? `/tracks/${track.slug}` : undefined,
    noIndex: !track,
    jsonLd: track
      ? {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: track.title,
          description: track.description,
          inLanguage: lang,
          isPartOf: { '@type': 'WebSite', name: 'Clayverse AI', url: 'https://clayverseai.vercel.app' },
          hasPart: track.courses.map((course) => ({
            '@type': 'Course',
            name: course.title,
            description: course.description,
            url: `https://clayverseai.vercel.app/courses/${course.slug}`,
          })),
        }
      : undefined,
  });

  if (!track) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <EmptyState
          title="Track not found"
          description="This learning track may have moved or never existed. Browse the full catalogue to find your route."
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
    );
  }

  const Icon = TRACK_ICONS[track.icon];
  const accent = TRACK_ACCENTS[track.accent];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link to="/" className="hover:text-teal-700">
              Home
            </Link>
          </li>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <li>
            <Link to="/tracks" className="hover:text-teal-700">
              Tracks
            </Link>
          </li>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <li aria-current="page" className="font-semibold text-slate-700">
            {track.title}
          </li>
        </ol>
      </nav>

      <header className="mt-6 flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-start sm:p-8">
        <span
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${accent.gradient} text-white shadow-lg`}
        >
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <div className="flex-1">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">Learning track</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-950">
            {track.title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{track.description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-teal-600" aria-hidden="true" />
              {track.courses.length} {track.courses.length === 1 ? 'course' : 'courses'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-teal-600" aria-hidden="true" />
              {track.articleCount} lessons
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-4 w-4 text-teal-600" aria-hidden="true" />
              {track.readingMinutes} min of reading
            </span>
          </div>
        </div>
      </header>

      <div className="mt-8 space-y-5">
        {track.courses.map((course) => (
          <section
            key={course.slug}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-xl font-bold text-slate-950">{course.title}</h2>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ring-1 ${accent.badge}`}>
                    {course.level}
                  </span>
                </div>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{course.description}</p>
              </div>
              <Link
                to={`/courses/${course.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-100"
              >
                Open course
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {course.chapters.map((chapter) => (
                <div key={chapter.slug} className="rounded-2xl bg-slate-50 px-4 py-3">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                    Chapter {chapter.order}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-800">{chapter.title}</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    {chapter.articles.length} {chapter.articles.length === 1 ? 'lesson' : 'lessons'}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
