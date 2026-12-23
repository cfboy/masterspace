import { initReactI18next, useTranslation } from 'react-i18next';

import { createInstance } from 'i18next';

import type { Lang } from '@/lib/sanity';

import en from './en.json';
import es from './es.json';

/** Each language has its own URL, so search engines can index both. */
export const LANG_PATHS: Record<Lang, string> = { es: '/', en: '/en/' };

export const langFromPath = (pathname: string): Lang =>
  /^\/en(\/|$)/.test(pathname) ? 'en' : 'es';

export function createI18n(lng: Lang) {
  const i18n = createInstance();
  void i18n.use(initReactI18next).init({
    lng,
    fallbackLng: 'es',
    initAsync: false,
    resources: { es: { translation: es }, en: { translation: en } },
    interpolation: { escapeValue: false },
  });
  return i18n;
}

export function useLang(): Lang {
  return useTranslation().i18n.language as Lang;
}
