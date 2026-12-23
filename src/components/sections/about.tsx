import { useTranslation } from 'react-i18next';

import founderPhoto from '@/assets/owner.png';
import { useLang } from '@/i18n';
import { useContent } from '@/lib/content-context';
import { localized, responsiveImage } from '@/lib/sanity';

export function About() {
  const { t } = useTranslation();
  const lang = useLang();
  const { business: biz, certifications } = useContent();

  const stats = [
    { value: `${biz.yearsExperience}+`, label: t('about.stat_years') },
    { value: `${biz.projectsCompleted}+`, label: t('about.stat_projects') },
    { value: `${certifications.length || 3}`, label: t('about.stat_certs') },
  ];
  const photo = biz.founderImage
    ? responsiveImage(biz.founderImage, [400, 640, 960], 4 / 5)
    : { src: founderPhoto };

  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="bg-card section-space">
      <div className="shell grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <figure className="scroll-rise max-w-md lg:max-w-none">
          <img
            {...photo}
            sizes="(min-width: 1024px) 38vw, 92vw"
            alt={`${biz.founderName}, ${localized(biz, 'founderRole', lang)}`}
            width={640}
            height={800}
            loading="lazy"
            decoding="async"
            className="bg-secondary aspect-4/5 w-full object-cover"
          />
          <figcaption className="mt-4">
            <span className="font-display block text-xl">{biz.founderName}</span>
            <span className="text-muted-foreground mt-1 block">
              {localized(biz, 'founderRole', lang)}
            </span>
          </figcaption>
        </figure>

        <div className="scroll-rise lg:pt-4">
          <h2 id="nosotros-title" className="font-display text-3xl leading-tight md:text-5xl">
            {t('about.title')}
          </h2>
          <p className="mt-6 max-w-[62ch] text-xl leading-relaxed">{t('about.description')}</p>

          <dl className="mt-10 grid max-w-2xl gap-x-10 gap-y-8 sm:grid-cols-2">
            {(['mission', 'vision'] as const).map((key) => (
              <div key={key}>
                <dt className="font-display text-primary text-xl">{t(`about.${key}_title`)}</dt>
                <dd className="text-muted-foreground mt-2 text-lg leading-relaxed">
                  {t(`about.${key}`)}
                </dd>
              </div>
            ))}
          </dl>

          <dl className="border-border mt-12 max-w-2xl border-t">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="border-border flex items-baseline justify-between gap-6 border-b py-4"
              >
                <dt className="text-lg">{label}</dt>
                <dd className="font-display text-primary text-2xl">{value}</dd>
              </div>
            ))}
          </dl>

          <p className="text-muted-foreground mt-8 max-w-2xl text-lg">
            {(['structure', 'design', 'technique', 'quality'] as const)
              .map((key) => t(`about.badges.${key}`))
              .join(', ')}
          </p>
        </div>
      </div>
    </section>
  );
}
