import { useTranslation } from 'react-i18next';

import { ExternalLink } from '@/components/ui/external-link';
import { Logo } from '@/components/ui/logo';
import { NAV_LINKS } from '@/lib/constants';
import { useContent } from '@/lib/content-context';
import { telHref } from '@/lib/sanity';

const linkClass =
  'text-ms-silver hover:text-ms-gold inline-flex min-h-11 items-center text-lg transition-colors';

export function Footer() {
  const { t } = useTranslation();
  const { business: biz } = useContent();

  return (
    <footer className="on-dark bg-ms-black">
      <div className="shell">
        <div className="grid gap-12 py-16 md:grid-cols-[2fr_1fr_1.2fr] md:py-20">
          <div>
            <a href="#inicio" aria-label={t('a11y.home')} className="text-ms-gold inline-block">
              <Logo className="w-44" />
            </a>
            <p className="text-ms-silver mt-4 max-w-xs text-lg leading-relaxed">
              {t('hero.tagline')}
            </p>
          </div>

          <nav aria-label={t('a11y.footer_nav')}>
            <h2 className="font-display mb-3 text-lg">{t('footer.links')}</h2>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.key}>
                  <a href={link.href} className={linkClass}>
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display mb-3 text-lg">{t('contact.title')}</h2>
            <ul>
              <li>
                <a href={telHref(biz.phone)} className={linkClass}>
                  {biz.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${biz.email}`} className={linkClass}>
                  {biz.email}
                </a>
              </li>
              {biz.instagram && (
                <li>
                  <ExternalLink href={biz.instagram} className={linkClass}>
                    Instagram
                  </ExternalLink>
                </li>
              )}
              {biz.facebook && (
                <li>
                  <ExternalLink href={biz.facebook} className={linkClass}>
                    Facebook
                  </ExternalLink>
                </li>
              )}
            </ul>
          </div>
        </div>

        <p
          className="border-ms-graphite text-ms-stone border-t py-6 font-sans text-sm"
          suppressHydrationWarning
        >
          {t('footer.copyright', { year: new Date().getFullYear() })}
        </p>
      </div>
    </footer>
  );
}
