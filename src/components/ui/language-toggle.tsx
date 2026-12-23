import { LANG_PATHS, useLang } from '@/i18n';

/** Real links, so both languages are crawlable and shareable. */
export function LanguageToggle() {
  const other = useLang() === 'es' ? 'en' : 'es';

  return (
    <a
      href={LANG_PATHS[other]}
      hrefLang={other}
      lang={other}
      className="hover:text-primary inline-flex min-h-11 items-center px-2 font-sans text-sm transition-colors"
    >
      {other === 'en' ? 'English' : 'Español'}
    </a>
  );
}
