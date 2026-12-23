import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';

import { createI18n } from '@/i18n';
import type { Lang, SiteContent } from '@/lib/sanity';

import { Root } from './Root';

export { fetchContent } from '@/lib/sanity';
export { buildHead, buildSitemap } from '@/seo/head';

export function render(lang: Lang, content: SiteContent) {
  return renderToString(
    <StrictMode>
      <Root i18n={createI18n(lang)} initialContent={content} revalidate />
    </StrictMode>
  );
}
