import {
  CONTENT_LANGUAGES,
  resolveContentLanguage,
  trackCatalog,
  type ContentLanguage,
} from './catalog';
import { estimateReadingMinutes, parseFrontmatter } from './markdown';
import type {
  Article,
  ArticleNeighbors,
  ArticleView,
  ChapterView,
  CourseDefinition,
  CourseView,
  Difficulty,
  LocalizedText,
  TrackDefinition,
  TrackView,
} from './types';

/**
 * Content loader.
 *
 * Markdown files are discovered at build time with Vite's `import.meta.glob`,
 * so articles ship as static, SEO-friendly assets with no runtime fetch.
 * Path convention: `src/content/<lang>/<track>/<course>/<article>.md`.
 */
const contentModules = import.meta.glob('../../content/**/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const DIFFICULTIES: Difficulty[] = ['Beginner', 'Intermediate', 'Advanced'];

const articleStore = new Map<string, Map<ContentLanguage, Article>>();

function toInt(value: string | undefined, fallback: number): number {
  const parsed = Number.parseInt(value ?? '', 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function toDifficulty(value: string | undefined): Difficulty {
  return DIFFICULTIES.includes(value as Difficulty) ? (value as Difficulty) : 'Beginner';
}

function buildStore() {
  for (const [path, raw] of Object.entries(contentModules)) {
    const normalized = path.replace(/\\/g, '/');
    const marker = '/content/';
    const markerIndex = normalized.lastIndexOf(marker);
    if (markerIndex === -1) continue;

    const relative = normalized.slice(markerIndex + marker.length);
    const parts = relative.split('/');
    if (parts.length !== 4) continue;

    const [langFolder, trackSlug, courseSlug, fileName] = parts;
    if (!(CONTENT_LANGUAGES as readonly string[]).includes(langFolder)) continue;

    const definition = findCourseDefinition(courseSlug);
    if (!definition || definition.track.slug !== trackSlug) continue;

    const { data, body } = parseFrontmatter(raw);
    const title = data.title?.trim();
    const description = data.description?.trim();
    const chapter = data.chapter?.trim() || 'Lessons';
    if (!title || !description) {
      console.warn(`[content] Skipping ${path}: title and description are required in frontmatter.`);
      continue;
    }

    const slug = fileName.replace(/\.md$/, '');
    const chapterOrder = toInt(data.chapterOrder, 1);
    const article: Article = {
      slug,
      trackSlug,
      courseSlug,
      chapterSlug: `chapter-${chapterOrder}`,
      chapter,
      chapterOrder,
      order: toInt(data.order, 1),
      title,
      description,
      difficulty: toDifficulty(data.difficulty),
      tags: (data.tags ?? '')
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
      updatedAt: data.updatedAt ?? '',
      body,
      lang: langFolder as ContentLanguage,
      isFallback: false,
      readingMinutes: estimateReadingMinutes(body),
    };

    const key = `${trackSlug}/${courseSlug}/${slug}`;
    const bucket = articleStore.get(key) ?? new Map<ContentLanguage, Article>();
    bucket.set(langFolder as ContentLanguage, article);
    articleStore.set(key, bucket);
  }
}

function findCourseDefinition(courseSlug: string):
  | { track: TrackDefinition; course: CourseDefinition }
  | null {
  for (const track of trackCatalog) {
    const course = track.courses.find((entry) => entry.slug === courseSlug);
    if (course) return { track, course };
  }
  return null;
}

export function localized(text: LocalizedText, lang: string): string {
  const resolved = resolveContentLanguage(lang);
  const direct = (text as Record<string, string | undefined>)[lang];
  return text[resolved] ?? direct ?? text.en;
}

function pickArticle(key: string, lang: string): Article | null {
  const bucket = articleStore.get(key);
  if (!bucket) return null;

  const target = resolveContentLanguage(lang);
  const selected = bucket.get(target) ?? bucket.get('en');
  if (!selected) return null;

  return { ...selected, isFallback: selected.lang !== target };
}

function toArticleView(
  article: Article,
  track: TrackDefinition,
  course: CourseDefinition,
  lang: string,
): ArticleView {
  return {
    ...article,
    trackTitle: localized(track.title, lang),
    courseTitle: localized(course.title, lang),
  };
}

function toChapters(articles: ArticleView[]): ChapterView[] {
  const chapters = new Map<string, ChapterView>();

  for (const article of articles) {
    const existing = chapters.get(article.chapterSlug);
    if (existing) {
      existing.articles.push(article);
      continue;
    }
    chapters.set(article.chapterSlug, {
      slug: article.chapterSlug,
      title: article.chapter,
      order: article.chapterOrder,
      articles: [article],
    });
  }

  return [...chapters.values()]
    .sort((a, b) => a.order - b.order)
    .map((chapter) => ({
      ...chapter,
      articles: chapter.articles.sort((a, b) => a.order - b.order),
    }));
}

export function getCourse(courseSlug: string, lang: string): CourseView | null {
  const definition = findCourseDefinition(courseSlug);
  if (!definition) return null;

  const { track, course } = definition;
  const prefix = `${track.slug}/${course.slug}/`;
  const articles = [...articleStore.keys()]
    .filter((key) => key.startsWith(prefix))
    .map((key) => pickArticle(key, lang))
    .filter((article): article is Article => article !== null)
    .map((article) => toArticleView(article, track, course, lang));

  const chapters = toChapters(articles);
  return {
    slug: course.slug,
    trackSlug: track.slug,
    title: localized(course.title, lang),
    description: localized(course.description, lang),
    level: course.level,
    order: course.order,
    chapters,
    articleCount: articles.length,
    readingMinutes: articles.reduce((total, article) => total + article.readingMinutes, 0),
  };
}

export function getTrack(trackSlug: string, lang: string): TrackView | null {
  const track = trackCatalog.find((entry) => entry.slug === trackSlug);
  if (!track) return null;

  const courses = track.courses
    .map((course) => getCourse(course.slug, lang))
    .filter((course): course is CourseView => course !== null)
    .sort((a, b) => a.order - b.order);

  return {
    slug: track.slug,
    title: localized(track.title, lang),
    description: localized(track.description, lang),
    icon: track.icon,
    accent: track.accent,
    courses,
    articleCount: courses.reduce((total, course) => total + course.articleCount, 0),
    readingMinutes: courses.reduce((total, course) => total + course.readingMinutes, 0),
  };
}

export function listTracks(lang: string): TrackView[] {
  return trackCatalog
    .map((track) => getTrack(track.slug, lang))
    .filter((track): track is TrackView => track !== null);
}

export function listCourseArticles(courseSlug: string, lang: string): ArticleView[] {
  const course = getCourse(courseSlug, lang);
  if (!course) return [];
  return course.chapters.flatMap((chapter) => chapter.articles);
}

export function getAllArticles(lang: string): ArticleView[] {
  return trackCatalog.flatMap((track) =>
    track.courses.flatMap((course) => listCourseArticles(course.slug, lang)),
  );
}

export function getArticle(courseSlug: string, articleSlug: string, lang: string): ArticleView | null {
  const definition = findCourseDefinition(courseSlug);
  if (!definition) return null;

  const key = `${definition.track.slug}/${definition.course.slug}/${articleSlug}`;
  const article = pickArticle(key, lang);
  if (!article) return null;

  return toArticleView(article, definition.track, definition.course, lang);
}

export function findArticleBySlug(articleSlug: string, lang: string): ArticleView | null {
  for (const track of trackCatalog) {
    for (const course of track.courses) {
      const key = `${track.slug}/${course.slug}/${articleSlug}`;
      if (articleStore.has(key)) {
        return getArticle(course.slug, articleSlug, lang);
      }
    }
  }
  return null;
}

export function getArticleNeighbors(
  courseSlug: string,
  articleSlug: string,
  lang: string,
): ArticleNeighbors {
  const articles = listCourseArticles(courseSlug, lang);
  const index = articles.findIndex((article) => article.slug === articleSlug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: articles[index - 1] ?? null,
    next: articles[index + 1] ?? null,
  };
}

export const contentPaths = {
  track: (trackSlug: string) => `/tracks/${trackSlug}`,
  course: (courseSlug: string) => `/courses/${courseSlug}`,
  article: (articleSlug: string) => `/articles/${articleSlug}`,
};

buildStore();
