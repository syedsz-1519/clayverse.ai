export interface ParsedMarkdown {
  data: Record<string, string>;
  body: string;
}

/**
 * Minimal, dependency-free frontmatter parser.
 *
 * Supported syntax:
 *   key: value
 *   key: "quoted value"
 *   tags: a, b, c
 *
 * Only flat string metadata is supported on purpose. Rich content belongs in
 * the Markdown body, and translation metadata lives in frontmatter values.
 */
export function parseFrontmatter(raw: string): ParsedMarkdown {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw.trim());
  if (!match) {
    return { data: {}, body: raw.trim() };
  }

  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(':');
    if (separator <= 0) continue;
    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }

  return { data, body: match[2].trim() };
}

export interface MarkdownHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

/** Stable, unicode-friendly anchor id for a heading. */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}

/** Extracts h2/h3 headings for the "On this page" table of contents. */
export function extractHeadings(body: string): MarkdownHeading[] {
  const headings: MarkdownHeading[] = [];
  let insideFence = false;

  for (const line of body.split(/\r?\n/)) {
    if (line.trimStart().startsWith('```')) {
      insideFence = !insideFence;
      continue;
    }
    if (insideFence) continue;

    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (!match) continue;

    const text = match[2].replace(/[*_`]/g, '').trim();
    headings.push({
      id: slugifyHeading(text),
      text,
      level: match[1].length as 2 | 3,
    });
  }

  return headings;
}

/** Rough reading estimate at ~200 words per minute. */
export function estimateReadingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
