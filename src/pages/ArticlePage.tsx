import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock3,
  Languages,
  List,
  Share2,
  Bookmark,
  BookmarkCheck,
} from 'lucide-react';
import { useLanguageMultilingual } from '../hooks/useLanguageMultilingual';
import { usePageSeo } from '../lib/seo';
import { LANGUAGE_LABELS } from '../lib/languages';
import {
  findArticleBySlug,
  getArticleNeighbors,
  getCourse,
  getTrack,
} from '../lib/content/loader';
import { extractHeadings } from '../lib/content/markdown';
import type { CourseView } from '../lib/content/types';
import MarkdownBody from '../components/content/MarkdownBody';
import { EmptyState } from '../components/ui/PageState';

const DIFFICULTY_STYLES: Record<string, string> = {
  Beginner: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Intermediate: 'bg-amber-50 text-amber-700 ring-amber-200',
  Advanced: 'bg-rose-50 text-rose-700 ring-rose-200',
};

function formatDate(value: string): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function CourseContents({
  course,
  currentSlug,
  onNavigate,
}: {
  course: CourseView;
  currentSlug: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      <Link
        to={`/courses/${course.slug}`}
        className="mt-2 block rounded-xl px-2 py-1.5 text-sm font-bold text-slate-900 hover:bg-slate-50"
      >
        {course.title}
      </Link>

      <div className="mt-2 space-y-4">
        {course.chapters.map((chapter) => (
          <div key={chapter.slug}>
            <p className="px-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              {chapter.order}. {chapter.title}
            </p>
            <ul className="mt-1 space-y-0.5">
              {chapter.articles.map((entry) => {
                const isCurrent = entry.slug === currentSlug;
                return (
                  <li key={entry.slug}>
                    <Link
                      to={`/articles/${entry.slug}`}
                      onClick={onNavigate}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`block rounded-xl px-2 py-1.5 text-sm transition-colors ${
                        isCurrent
                          ? 'border-2 border-[#0B1020] bg-[#FFEDE7] font-bold text-[#0B1020]'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      {entry.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

export default function ArticlePage() {
  const { articleSlug = '' } = useParams();
  const { lang, setLang } = useLanguageMultilingual();
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('clayverse_bookmarks') ?? '[]') as string[];
      setBookmarked(saved.includes(articleSlug));
    } catch {
      setBookmarked(false);
    }
  }, [articleSlug]);

  const shareArticle = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: article?.title, text: article?.description, url: window.location.href });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
      }
    } catch {
      // User cancelled the native share sheet.
    }
  };

  const toggleBookmark = () => {
    try {
      const saved = JSON.parse(localStorage.getItem('clayverse_bookmarks') ?? '[]') as string[];
      const next = saved.includes(articleSlug)
        ? saved.filter((slug) => slug !== articleSlug)
        : [...saved, articleSlug];
      localStorage.setItem('clayverse_bookmarks', JSON.stringify(next));
      setBookmarked(!saved.includes(articleSlug));
    } catch {
      setBookmarked(false);
    }
  };

  const article = useMemo(() => findArticleBySlug(articleSlug, lang), [articleSlug, lang]);
  const course = useMemo(
    () => (article ? getCourse(article.courseSlug, lang) : null),
    [article, lang],
  );
  const track = useMemo(
    () => (article ? getTrack(article.trackSlug, lang) : null),
    [article, lang],
  );
  const neighbors = useMemo(
    () =>
      article
        ? getArticleNeighbors(article.courseSlug, article.slug, lang)
        : { previous: null, next: null },
    [article, lang],
  );
  const headings = useMemo(() => (article ? extractHeadings(article.body) : []), [article]);

  usePageSeo({
    title: article ? article.title : 'Article not found',
    description: article?.description,
    path: article ? `/articles/${article.slug}` : undefined,
    type: 'article',
    noIndex: !article,
    jsonLd:
      article && course
        ? [
            {
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: article.title,
              description: article.description,
              dateModified: article.updatedAt || undefined,
              inLanguage: lang === 'ur' ? 'ur' : lang,
              isAccessibleForFree: true,
              isPartOf: {
                '@type': 'Course',
                name: course.title,
                provider: {
                  '@type': 'EducationalOrganization',
                  name: 'Clayverse AI',
                  url: 'https://clayverseai.vercel.app',
                },
              },
              author: {
                '@type': 'Organization',
                name: 'Clayverse AI',
                url: 'https://clayverseai.vercel.app',
              },
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://clayverseai.vercel.app/' },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Tracks',
                  item: 'https://clayverseai.vercel.app/tracks',
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: course.title,
                  item: `https://clayverseai.vercel.app/courses/${course.slug}`,
                },
                {
                  '@type': 'ListItem',
                  position: 4,
                  name: article.title,
                  item: `https://clayverseai.vercel.app/articles/${article.slug}`,
                },
              ],
            },
          ]
        : undefined,
  });

  if (!article || !course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <EmptyState
          title="Article not found"
          description="This lesson is not in the library yet. Browse the learning tracks to find the right chapter."
          action={
            <Link
              to="/tracks"
              className="inline-flex items-center gap-2 rounded-md border-2 border-[#0B1020] bg-[#FF7A45] px-4 py-2.5 text-sm font-bold text-[#0B1020] shadow-[3px_3px_0_#0B1020]"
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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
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
          <li>
            <Link to={`/courses/${course.slug}`} className="hover:text-teal-700">
              {course.title}
            </Link>
          </li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-6 lg:grid-cols-[230px_minmax(0,1fr)] xl:grid-cols-[230px_minmax(0,1fr)_220px]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-lg border-2 border-[#0B1020] bg-white p-4 shadow-[4px_4px_0_#0B1020]">
            <p className="px-2 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
              Course contents
            </p>
            <CourseContents course={course} currentSlug={article.slug} />
          </div>
        </aside>

        <article aria-labelledby="article-title" className="min-w-0">
          <details className="mb-5 rounded-lg border-2 border-[#0B1020] bg-white p-4 shadow-[4px_4px_0_#0B1020] lg:hidden">
            <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
              <BookOpen className="h-4 w-4 text-teal-600" aria-hidden="true" />
              Course contents
            </summary>
            <CourseContents course={course} currentSlug={article.slug} />
          </details>
          <div
            role="tablist"
            aria-label="Article language"
            className="mb-4 flex flex-wrap gap-2 rounded-lg border-2 border-[#0B1020] bg-white p-2 shadow-[4px_4px_0_#0B1020]"
          >
            {(['en', 'hi', 'te', 'mr', 'ta', 'ur', 'roman_ur', 'hinglish'] as const).map((code) => (
              <button
                key={code}
                type="button"
                role="tab"
                aria-selected={lang === code}
                onClick={() => setLang(code)}
                className={`rounded-full border-2 border-[#0B1020] px-3 py-1.5 text-xs font-bold transition-transform active:translate-x-0.5 active:translate-y-0.5 ${
                  lang === code ? 'bg-[#0B1020] text-white' : 'bg-white text-[#0B1020] hover:bg-[#F7F5F0]'
                }`}
              >
                {LANGUAGE_LABELS[code]}
              </button>
            ))}
          </div>

          <header className="rounded-lg border-2 border-[#0B1020] bg-white p-5 shadow-[4px_4px_0_#0B1020] sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#0B1020] bg-[#FFEDE7] px-2.5 py-1 font-mono text-[11px] font-bold text-[#5B1B00]">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {course.title}
              </span>
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${
                  DIFFICULTY_STYLES[article.difficulty] ?? DIFFICULTY_STYLES.Beginner
                }`}
              >
                {article.difficulty}
              </span>
            </div>

            <h1
              id="article-title"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            >
              {article.title}
            </h1>
            <p className="mt-3 text-base leading-7 text-slate-600">{article.description}</p>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readingMinutes} min read
              </span>
              {article.updatedAt ? (
                <span>Updated {formatDate(article.updatedAt)}</span>
              ) : null}
              <button
                type="button"
                onClick={toggleBookmark}
                aria-pressed={bookmarked}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-semibold transition-colors ${
                  bookmarked
                    ? 'border-[#0B1020] bg-[#BEFFDD] text-[#003825]'
                    : 'border-[#0B1020] bg-white text-[#0B1020] hover:bg-[#FFEDE7]'
                }`}
              >
                {bookmarked ? (
                  <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {bookmarked ? 'Saved' : 'Save'}
              </button>
              <button
                type="button"
                onClick={shareArticle}
                className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#0B1020] bg-white px-2.5 py-1.5 text-xs font-bold text-[#0B1020] shadow-[2px_2px_0_#0B1020] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#0B1020]"
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                Share
              </button>
            </div>

            {article.isFallback ? (
              <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
                This article has not been translated into {LANGUAGE_LABELS[lang]} yet, so the
                English version is shown. The rest of the interface remains in your language.
              </p>
            ) : null}
          </header>

          {headings.length > 0 ? (
            <details className="mt-5 rounded-lg border-2 border-[#0B1020] bg-white px-4 py-3 shadow-[3px_3px_0_#0B1020] xl:hidden">
              <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
                <List className="h-4 w-4 text-teal-600" aria-hidden="true" />
                On this page
              </summary>
              <ul className="mt-3 space-y-1.5">
                {headings.map((heading) => (
                  <li key={heading.id} className={heading.level === 3 ? 'pl-4' : ''}>
                    <a
                      href={`#${heading.id}`}
                      className="text-sm text-slate-600 hover:text-teal-700"
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ) : null}

          <MarkdownBody body={article.body} className="mt-6" />

          <nav
            aria-label="Article navigation"
            className="mt-12 grid gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2"
          >
            {neighbors.previous ? (
              <Link
                to={`/articles/${neighbors.previous.slug}`}
                className="group rounded-lg border-2 border-[#0B1020] bg-white p-4 shadow-[3px_3px_0_#0B1020] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-400">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous
                </span>
                <span className="mt-1 block font-semibold text-slate-800 group-hover:text-teal-800">
                  {neighbors.previous.title}
                </span>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}

            {neighbors.next ? (
              <Link
                to={`/articles/${neighbors.next.slug}`}
                className="group rounded-lg border-2 border-[#0B1020] bg-[#FF7A45] p-4 text-right shadow-[3px_3px_0_#0B1020] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 sm:col-start-2"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-400">
                  Next
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1 block font-semibold text-slate-800 group-hover:text-teal-800">
                  {neighbors.next.title}
                </span>
              </Link>
            ) : null}
          </nav>
        </article>

        <aside className="hidden xl:block">
          {headings.length > 0 ? (
            <div className="sticky top-24 rounded-lg border-2 border-[#0B1020] bg-white p-4 shadow-[4px_4px_0_#0B1020]">
              <p className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#414658]">
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                On this page
              </p>
              <nav aria-label="Table of contents" className="mt-3">
                <ul className="space-y-1 border-l-2 border-[#EFECE4]">
                  {headings.map((heading) => (
                    <li key={heading.id} className={heading.level === 3 ? 'pl-7' : 'pl-4'}>
                      <a
                        href={`#${heading.id}`}
                        className="-ml-px block border-l border-transparent py-0.5 text-sm leading-5 text-slate-500 transition-colors hover:border-teal-400 hover:text-teal-700"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
