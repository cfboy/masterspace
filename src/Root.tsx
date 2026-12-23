import { useEffect, useState } from 'react';
import { I18nextProvider } from 'react-i18next';

import type { i18n } from 'i18next';

import App from '@/App';
import { ContentContext } from '@/lib/content-context';
import { type SiteContent, fetchContent } from '@/lib/sanity';

interface RootProps {
  i18n: i18n;
  initialContent: SiteContent;
  /** Content was baked at build time: check the CMS for edits published since. */
  revalidate?: boolean;
}

export function Root({ i18n, initialContent, revalidate = false }: RootProps) {
  const [content, setContent] = useState(initialContent);

  useEffect(() => {
    if (!revalidate) return;
    let cancelled = false;
    const timer = setTimeout(() => {
      fetchContent()
        .then((fresh) => {
          const changed = JSON.stringify(fresh) !== JSON.stringify(initialContent);
          if (!cancelled && changed) setContent(fresh);
        })
        .catch(() => {
          // Offline or CMS down: the prerendered content stays on screen
        });
    }, 2000);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [revalidate, initialContent]);

  return (
    <I18nextProvider i18n={i18n}>
      <ContentContext value={content}>
        <App />
      </ContentContext>
    </I18nextProvider>
  );
}
