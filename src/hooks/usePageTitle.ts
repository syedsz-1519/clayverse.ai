import { useEffect } from 'react';

const SITE_NAME = 'Clayverse AI';

/** Keeps the document title in sync with the active route. */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} — Learn AI, one concept at a time`;
  }, [title]);
}
