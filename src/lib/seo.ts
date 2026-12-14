import { useEffect } from 'react';

export const SITE_NAME = 'Clayverse AI';
export const SITE_URL = 'https://clayverseai.vercel.app';

export const DEFAULT_DESCRIPTION =
  'Learn AI one concept at a time: beginner-safe lessons on machine learning, neural networks, LLMs, prompting, and RAG, with practice and a mock interviewer.';

export type SeoPageType = 'website' | 'article' | 'course';

export interface SeoOptions {
  title: string;
  description?: string;
  /** Path used for the canonical URL. Defaults to the current location. */
  path?: string;
  type?: SeoPageType;
  /** Structured data for this page. Replaces the previous page's block. */
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
  noIndex?: boolean;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

function writeJsonLd(json: string) {
  const existing = document.getElementById('page-jsonld');
  if (!json) {
    existing?.remove();
    return;
  }

  const script = (existing as HTMLScriptElement | null) ?? document.createElement('script');
  script.id = 'page-jsonld';
  script.type = 'application/ld+json';
  script.textContent = json;
  if (!existing) document.head.appendChild(script);
}

function canonicalPath(path?: string): string {
  const raw = path ?? (typeof window === 'undefined' ? '/' : window.location.pathname);
  const withoutHash = raw.split('#')[0];
  return `${SITE_URL}${withoutHash.startsWith('/') ? withoutHash : `/${withoutHash}`}`;
}

/** Updates document title, canonical URL, social metadata and JSON-LD for a route. */
export function usePageSeo({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  type = 'website',
  jsonLd,
  noIndex = false,
}: SeoOptions) {
  const structuredData = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const fullTitle = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} — Learn AI, one concept at a time`;
    const url = canonicalPath(path);

    document.title = fullTitle;

    upsertMeta('name', 'description', description);
    upsertMeta(
      'name',
      'robots',
      noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
    );
    upsertLink('canonical', url);

    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:url', url);

    writeJsonLd(structuredData);
  }, [title, description, path, type, structuredData, noIndex]);
}

/** BreadcrumbList helper for article and course pages. */
export function breadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
