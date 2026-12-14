import type { Language } from '../../hooks/useLanguageMultilingual';

/** A piece of copy that may exist in several languages. English is mandatory. */
export type LocalizedText = { en: string } & Partial<Record<Language, string>>;

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type TrackIcon = 'sparkles' | 'brain' | 'bot' | 'code' | 'target';

export type TrackAccent = 'teal' | 'emerald' | 'cyan' | 'lime';

export interface CourseDefinition {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  level: Difficulty;
  /** Sort order inside its track. */
  order: number;
}

export interface TrackDefinition {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  icon: TrackIcon;
  accent: TrackAccent;
  courses: CourseDefinition[];
}

/** Raw article metadata parsed from Markdown frontmatter. */
export interface ArticleFrontmatter {
  title: string;
  description: string;
  chapter: string;
  chapterOrder: number;
  order: number;
  difficulty: Difficulty;
  tags: string[];
  updatedAt: string;
}

/** A single localized article, built from a Markdown file. */
export interface Article extends ArticleFrontmatter {
  slug: string;
  trackSlug: string;
  courseSlug: string;
  chapterSlug: string;
  body: string;
  lang: Language;
  /** True when the requested language was missing and English was used. */
  isFallback: boolean;
  readingMinutes: number;
}

export interface ArticleView extends Article {
  trackTitle: string;
  courseTitle: string;
}

export interface ChapterView {
  slug: string;
  title: string;
  order: number;
  articles: ArticleView[];
}

export interface CourseView {
  slug: string;
  trackSlug: string;
  title: string;
  description: string;
  level: Difficulty;
  order: number;
  chapters: ChapterView[];
  articleCount: number;
  readingMinutes: number;
}

export interface TrackView {
  slug: string;
  title: string;
  description: string;
  icon: TrackIcon;
  accent: TrackAccent;
  courses: CourseView[];
  articleCount: number;
  readingMinutes: number;
}

export interface ArticleNeighbors {
  previous: ArticleView | null;
  next: ArticleView | null;
}
