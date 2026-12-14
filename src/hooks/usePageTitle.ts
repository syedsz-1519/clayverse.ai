import { usePageSeo } from '../lib/seo';

/**
 * Keeps the document title, canonical URL and social metadata in sync with
 * the active route. Prefer `usePageSeo` when a page also needs structured data.
 */
export function usePageTitle(title: string, description?: string) {
  usePageSeo({ title, description });
}
