import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock3, Layers, Route } from 'lucide-react';
import { useLanguageMultilingual } from '../hooks/useLanguageMultilingual';
import { usePageTitle } from '../hooks/usePageTitle';
import { listTracks } from '../lib/content/loader';
import { TRACK_ACCENTS, TRACK_ICONS } from '../lib/content/visuals';
import { PageHeader } from '../components/ui/PageState';

export default function TracksPage() {
  usePageTitle('Learning tracks');
  const { lang } = useLanguageMultilingual();
  const tracks = useMemo(() => listTracks(lang), [lang]);

  const totalArticles = tracks.reduce((total, track) => total + track.articleCount, 0);
  const totalMinutes = tracks.reduce((total, track) => total + track.readingMinutes, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Structured learning"
        title="Pick a track. Follow it to the end."
        description="Every track is a focused route through AI: short chapters, clear articles, and practice that matches what you just read. No random video spiral."
      />

      <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Tracks', value: tracks.length, icon: Route },
          { label: 'Courses', value: tracks.reduce((total, track) => total + track.courses.length, 0), icon: Layers },
          { label: 'Articles', value: totalArticles, icon: BookOpen },
          { label: 'Minutes of reading', value: totalMinutes, icon: Clock3 },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm"
            >
              <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <Icon className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                {stat.label}
              </dt>
              <dd className="mt-1 font-display text-2xl font-bold text-slate-950">{stat.value}</dd>
            </div>
          );
        })}
      </dl>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {tracks.map((track) => {
          const Icon = TRACK_ICONS[track.icon];
          const accent = TRACK_ACCENTS[track.accent];

          return (
            <article
              key={track.slug}
              className={`group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${accent.hoverBorder}`}
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accent.gradient} text-white shadow-md`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${accent.badge}`}>
                  {track.courses.length} {track.courses.length === 1 ? 'course' : 'courses'}
                </span>
              </div>

              <h2 className="mt-5 font-display text-xl font-bold tracking-tight text-slate-950">
                {track.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{track.description}</p>

              <ul className="mt-4 space-y-1.5">
                {track.courses.map((course) => (
                  <li key={course.slug} className="flex items-center justify-between gap-3 text-sm">
                    <Link
                      to={`/courses/${course.slug}`}
                      className="font-semibold text-slate-700 hover:text-teal-700"
                    >
                      {course.title}
                    </Link>
                    <span className="text-xs text-slate-400">{course.articleCount} lessons</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                  {track.readingMinutes} min
                </span>
                <Link
                  to={`/tracks/${track.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800"
                >
                  Explore track
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
