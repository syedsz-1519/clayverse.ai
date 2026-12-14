import { getAllArticles } from '../content/loader';
import { extractHeadings } from '../content/markdown';
import { INTERVIEW_QUESTIONS_DATABASE, INTERVIEW_ROLES } from '../../data/interviewData';
import {
  aiToolsResources,
  familyTreeResources,
  generativeAIResources,
  promptingRAGResources,
  whatIsAIResources,
  type Resource,
} from '../../data/resourcesData';
import { roadmapSections } from '../../data/roadmapTerms';

export type SearchKind = 'article' | 'glossary' | 'resource' | 'interview';

export interface SearchEntry {
  id: string;
  kind: SearchKind;
  title: string;
  description: string;
  href: string;
  meta: string;
  keywords: string;
}

const KIND_ORDER: SearchKind[] = ['article', 'glossary', 'resource', 'interview'];

export const SEARCH_GROUPS: Record<SearchKind, { label: string; description: string }> = {
  article: { label: 'Lessons', description: 'Chapters from the learning tracks' },
  glossary: { label: 'Glossary', description: 'Plain-language definitions' },
  resource: { label: 'Resources', description: 'Curated external reading and video' },
  interview: { label: 'Interview bank', description: 'Questions Clay can ask you' },
};

const RESOURCE_SOURCES: Record<string, Resource[]>[] = [
  whatIsAIResources,
  familyTreeResources,
  generativeAIResources,
  promptingRAGResources,
  aiToolsResources,
];

function buildArticleEntries(): SearchEntry[] {
  return getAllArticles('en').map((article) => {
    const headings = extractHeadings(article.body)
      .map((heading) => heading.text)
      .join(' ');

    return {
      id: `article:${article.slug}`,
      kind: 'article',
      title: article.title,
      description: article.description,
      href: `/articles/${article.slug}`,
      meta: `${article.courseTitle} · ${article.readingMinutes} min read`,
      keywords: [article.chapter, ...article.tags, headings].join(' '),
    };
  });
}

function buildGlossaryEntries(): SearchEntry[] {
  return roadmapSections.flatMap((section) =>
    section.terms.map((term) => ({
      id: `glossary:${section.id}:${term.title}`,
      kind: 'glossary' as const,
      title: term.title,
      description: term.definition,
      href: `/glossary#glossary-${section.id}`,
      meta: section.title,
      keywords: `${section.title} ${section.subtitle}`,
    })),
  );
}

function buildResourceEntries(): SearchEntry[] {
  const seen = new Set<string>();
  const entries: SearchEntry[] = [];

  for (const source of RESOURCE_SOURCES) {
    for (const items of Object.values(source)) {
      for (const resource of items) {
        if (seen.has(resource.id)) continue;
        seen.add(resource.id);
        entries.push({
          id: `resource:${resource.id}`,
          kind: 'resource',
          title: resource.title,
          description: resource.description,
          href: resource.url,
          meta: `${resource.type === 'youtube' ? 'Video' : resource.type} · ${resource.difficulty}`,
          keywords: `${resource.type} ${resource.difficulty} ${resource.duration ?? ''}`,
        });
      }
    }
  }

  return entries;
}

function buildInterviewEntries(): SearchEntry[] {
  const roleTitles = new Map(INTERVIEW_ROLES.map((role) => [role.id, role.title]));

  return Object.values(INTERVIEW_QUESTIONS_DATABASE).flatMap((questions) =>
    questions.map((question) => ({
      id: `interview:${question.id}`,
      kind: 'interview' as const,
      title: question.topic,
      description: question.question,
      href: `/interview?question=${encodeURIComponent(question.id)}`,
      meta: `${roleTitles.get(question.role) ?? 'Interview'} · ${question.difficulty}`,
      keywords: [question.topic, question.difficulty, ...(question.keyConcepts ?? [])].join(' '),
    })),
  );
}

let cachedIndex: SearchEntry[] | null = null;

export function getSearchIndex(): SearchEntry[] {
  if (cachedIndex) return cachedIndex;

  const entries = [
    ...buildArticleEntries(),
    ...buildGlossaryEntries(),
    ...buildResourceEntries(),
    ...buildInterviewEntries(),
  ];

  cachedIndex = entries.map((entry) => ({
    ...entry,
    keywords: entry.keywords.toLowerCase(),
  }));

  return cachedIndex;
}

export function normalizeQuery(value: string): string {
  return value
    .toLocaleLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreEntry(entry: SearchEntry, query: string, tokens: string[]): number {
  const title = entry.title.toLocaleLowerCase();
  const description = entry.description.toLocaleLowerCase();
  const haystack = `${title} ${description} ${entry.keywords}`;

  let score = 0;

  if (title === query) score += 120;
  else if (title.startsWith(query)) score += 70;
  else if (title.includes(query)) score += 45;

  if (description.includes(query)) score += 18;
  if (entry.keywords.includes(query)) score += 10;

  for (const token of tokens) {
    if (!haystack.includes(token)) return 0;
    if (title.includes(token)) score += 12;
    else if (description.includes(token)) score += 5;
    else score += 1;
  }

  return score;
}

export function searchContent(query: string, limit = 40): SearchEntry[] {
  const normalized = normalizeQuery(query);
  if (!normalized) return [];

  const tokens = normalized.split(' ').filter(Boolean);
  const entries = getSearchIndex();

  return entries
    .map((entry) => ({ entry, score: scoreEntry(entry, normalized, tokens) }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, limit)
    .map((result) => result.entry);
}

export function groupSearchResults(entries: SearchEntry[]): Array<{
  kind: SearchKind;
  label: string;
  items: SearchEntry[];
}> {
  return KIND_ORDER.map((kind) => ({
    kind,
    label: SEARCH_GROUPS[kind].label,
    items: entries.filter((entry) => entry.kind === kind),
  })).filter((group) => group.items.length > 0);
}

/** Default suggestions shown before someone starts typing. */
export function suggestedSearches(limit = 6): SearchEntry[] {
  return getAllArticles('en')
    .slice(0, limit)
    .map((article) => ({
      id: `article:${article.slug}`,
      kind: 'article' as const,
      title: article.title,
      description: article.description,
      href: `/articles/${article.slug}`,
      meta: `${article.courseTitle} · ${article.readingMinutes} min read`,
      keywords: '',
    }));
}
