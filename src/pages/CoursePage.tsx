import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock3,
  GraduationCap,
  ListChecks,
} from 'lucide-react';
import { useLanguageMultilingual } from '../hooks/useLanguageMultilingual';
import { usePageSeo } from '../lib/seo';
import { getCourse, getTrack } from '../lib/content/loader';
import { EmptyState } from '../components/ui/PageState';

const DIFFICULTY_STYLES: Record<string, string> = {
  Beginner: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Intermediate: 'bg-amber-50 text-amber-700 ring-amber-200',
  Advanced: 'bg-rose-50 text-rose-700 ring-rose-200',
};

export default function CoursePage() {
  const { courseSlug = '' } = useParams();
  const { lang } = useLanguageMultilingual();
  const course = useMemo(() => getCourse(courseSlug, lang), [courseSlug, lang]);
  const track = useMemo(
    () => (course ? getTrack(course.trackSlug, lang) : null),
    [course, lang],
  );

  usePageSeo({
    title: course ? course.title : 'Course not found',
    description: course?.description,
    path: course ? `/courses/${course.slug}` : undefined,
    type: 'course',
    noIndex: !course,
    jsonLd: course
      ? {
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: course.title,
          description: course.description,
          inLanguage: lang,
          isAccessibleForFree: true,
          provider: {
            '@type': 'EducationalOrganization',
            name: 'Clayverse AI',
            url: 'https://clayverseai.vercel.app',
          },
          hasCourseInstance: {
            '@type': 'CourseInstance',
            courseMode: 'online',
            courseWorkload: `PT${Math.max(course.readingMinutes, 1)}M`,
          },
          syllabusSections: course.chapters.map((chapter) => ({
            '@type': 'Syllabus',
            name: chapter.title,
            numberOfItems: chapter.articles.length,
          })),
        }
      : undefined,
  });

  const numberedChapters = useMemo(() => {
    if (!course) return [];
    let lessonNumber = 0;
    return course.chapters.map((chapter) => ({
      ...chapter,
      articles: chapter.articles.map((article) => {
        lessonNumber += 1;
        return { article, number: lessonNumber };
      }),
    }));
  }, [course]);

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <EmptyState
          title="Course not found"
          description="The course you asked for is not in the catalogue. Pick a learning track and choose a course from there."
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
          {track ? (
            <>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <li>
                <Link to={`/tracks/${track.slug}`} className="hover:text-teal-700">
                  {track.title}
                </Link>
              </li>
            </>
          ) : null}
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <li aria-current="page" className="font-semibold text-slate-700">
            {course.title}
          </li>
        </ol>
      </nav>

      <header className="mt-6 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-bold text-teal-700 ring-1 ring-teal-200">
            <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
            Course
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${
              DIFFICULTY_STYLES[course.level] ?? DIFFICULTY_STYLES.Beginner
            }`}
          >
            {course.level}
          </span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          {course.title}
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">{course.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-4 w-4 text-teal-600" aria-hidden="true" />
            {course.articleCount} lessons
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-4 w-4 text-teal-600" aria-hidden="true" />
            {course.readingMinutes} min of reading
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ListChecks className="h-4 w-4 text-teal-600" aria-hidden="true" />
            {course.chapters.length} chapters
          </span>
        </div>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="space-y-6">
          {numberedChapters.map((chapter) => (
            <section
              key={chapter.slug}
              aria-labelledby={`chapter-${chapter.order}`}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="border-b border-slate-100 bg-slate-50/70 px-5 py-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  Chapter {chapter.order}
                </p>
                <h2
                  id={`chapter-${chapter.order}`}
                  className="mt-0.5 font-display text-lg font-bold text-slate-950"
                >
                  {chapter.title}
                </h2>
              </div>

              <ul className="divide-y divide-slate-100">
                {chapter.articles.map(({ article, number }) => (
                  <li key={article.slug}>
                    <Link
                      to={`/articles/${article.slug}`}
                      className="group flex items-start gap-4 px-5 py-4 transition-colors hover:bg-teal-50/40"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 font-mono text-xs font-bold text-slate-500 group-hover:bg-teal-100 group-hover:text-teal-700">
                        {String(number).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-slate-900 group-hover:text-teal-800">
                          {article.title}
                        </span>
                        <span className="mt-0.5 block truncate text-sm text-slate-500">
                          {article.description}
                        </span>
                        <span className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Clock3 className="h-3 w-3" aria-hidden="true" />
                            {article.readingMinutes} min read
                          </span>
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-500">
                            {article.difficulty}
                          </span>
                          {article.isFallback ? (
                            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-amber-700">
                              English fallback
                            </span>
                          ) : null}
                        </span>
                      </span>
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-teal-600"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {course.articleCount === 0 ? (
            <EmptyState
              title="Lessons are on the way"
              description="This course has its structure ready, but the articles are still being written. Check back soon."
            />
          ) : null}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
              Course details
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-500">Level</dt>
                <dd className="font-semibold text-slate-800">{course.level}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-500">Lessons</dt>
                <dd className="font-semibold text-slate-800">{course.articleCount}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-500">Est. reading</dt>
                <dd className="font-semibold text-slate-800">{course.readingMinutes} min</dd>
              </div>
            </dl>
            <Link
              to="/dashboard"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-teal-300 hover:text-teal-800"
            >
              Track your progress
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-3xl border border-teal-100 bg-teal-50/60 p-5">
            <h2 className="text-sm font-bold text-teal-900">How to use this course</h2>
            <p className="mt-1.5 text-sm leading-6 text-teal-900/80">
              Read in order, then open Practice for the matching topic. If a sentence feels
              unclear, the glossary is one click away.
            </p>
            <Link
              to="/glossary"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-900"
            >
              Open glossary
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
