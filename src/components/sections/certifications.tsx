import { useTranslation } from 'react-i18next';

import { useLang } from '@/i18n';
import { useContent } from '@/lib/content-context';
import { localized } from '@/lib/sanity';

export function Certifications() {
  const { t } = useTranslation();
  const lang = useLang();
  const { certifications } = useContent();

  return (
    <section
      id="certificaciones"
      aria-labelledby="certificaciones-title"
      className="bg-card section-space"
    >
      <div className="shell grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <h2 id="certificaciones-title" className="font-display text-3xl leading-tight md:text-5xl">
          {t('certifications.title')}
        </h2>
        <ul>
          {certifications.map((cert) => (
            <li
              key={cert._id}
              className="border-border grid gap-3 border-t py-8 first:border-t-0 first:pt-0 md:grid-cols-2 md:gap-10 lg:first:pt-2"
            >
              <div>
                <h3 className="font-display text-2xl leading-snug">
                  {localized(cert, 'title', lang)}
                </h3>
                <p className="text-primary mt-1 text-lg">{localized(cert, 'institution', lang)}</p>
              </div>
              <p className="text-muted-foreground max-w-[60ch] text-lg leading-relaxed">
                {localized(cert, 'description', lang)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
