import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

import { createI18n, langFromPath } from '@/i18n';
import { EMPTY_CONTENT, type SiteContent, fetchContent } from '@/lib/sanity';

import { Root } from './Root';
import './index.css';

const container = document.getElementById('root')!;
const lang = langFromPath(window.location.pathname);
const i18n = createI18n(lang);
const baked = document.getElementById('ms-content')?.textContent;

if (baked) {
  // Production: scripts/prerender.mjs already rendered this page
  hydrateRoot(
    container,
    <StrictMode>
      <Root i18n={i18n} initialContent={JSON.parse(baked) as SiteContent} revalidate />
    </StrictMode>
  );
} else {
  // Dev server: no prerendered markup, fetch first
  document.documentElement.lang = lang;
  fetchContent()
    .catch((err: unknown) => {
      console.error('Sanity content unavailable:', err);
      return EMPTY_CONTENT;
    })
    .then((content) => {
      createRoot(container).render(
        <StrictMode>
          <Root i18n={i18n} initialContent={content} />
        </StrictMode>
      );
    });
}
