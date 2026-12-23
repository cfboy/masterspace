import { useTranslation } from 'react-i18next';

import windowSmall from '@/assets/mockups/window-960.webp';
import windowLarge from '@/assets/mockups/window.webp';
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
    <section id="nosotros" aria-labelledby="nosotros-title" className="bg-card">
      <div className="relative">
        <img
          src={windowLarge}
          srcSet={`${windowSmall} 960w, ${windowLarge} 1920w`}
          sizes="100vw"
          alt=""
          width={1920}
          height={1344}
          loading="lazy"
          decoding="async"
          className="h-[55vh] w-full object-cover md:h-[70vh]"
        />
        <dl className="on-dark bg-ms-black/80 divide-ms-slate absolute inset-x-0 bottom-0 grid grid-cols-3 divide-x">
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col-reverse justify-end px-2 py-5 text-center md:py-7"
            >
              <dt className="text-muted-foreground mt-1 text-sm leading-snug md:text-lg">
                {label}
              </dt>
              <dd className="font-display text-primary text-2xl md:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="shell section-space grid items-center gap-14 lg:grid-cols-[1fr_24rem] lg:gap-20">
        <div className="scroll-rise">
          <h2 id="nosotros-title" className="font-display text-3xl leading-tight md:text-5xl">
            {t('about.title')}
          </h2>
          <p className="mt-6 max-w-[62ch] text-xl leading-relaxed">{t('about.description')}</p>

          <dl className="mt-10 max-w-[62ch] space-y-8">
            {(['mission', 'vision'] as const).map((key) => (
              <div key={key}>
                <dt className="font-display text-primary text-xl">{t(`about.${key}_title`)}</dt>
                <dd className="text-muted-foreground mt-2 text-lg leading-relaxed">
                  {t(`about.${key}`)}
                </dd>
              </div>
            ))}
          </dl>

          <ul className="mt-10 flex flex-wrap gap-2">
            {(['structure', 'design', 'technique', 'quality'] as const).map((key) => (
              <li key={key} className="border-border text-muted-foreground border px-4 py-2">
                {t(`about.badges.${key}`)}
              </li>
            ))}
          </ul>
        </div>

        <figure className="border-border border-t-primary scroll-rise max-w-md border">
          <img
            {...photo}
            sizes="(min-width: 1024px) 24rem, 92vw"
            alt={`${biz.founderName}, ${localized(biz, 'founderRole', lang)}`}
            width={640}
            height={800}
            loading="lazy"
            decoding="async"
            className="bg-secondary aspect-4/5 w-full object-cover"
          />
          <figcaption className="px-6 py-5">
            <span className="font-display block text-xl">{biz.founderName}</span>
            <span className="text-primary mt-1 block">{localized(biz, 'founderRole', lang)}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
