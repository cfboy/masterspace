import { useTranslation } from 'react-i18next';

import texture from '@/assets/dark-hero.webp';
import { useLang } from '@/i18n';
import { useContent } from '@/lib/content-context';
import {
  HERO_RATIO,
  HERO_SIZES,
  HERO_WIDTHS,
  heroImageOf,
  localized,
  responsiveImage,
} from '@/lib/sanity';

export function Hero() {
  const { t } = useTranslation();
  const lang = useLang();
  const hero = heroImageOf(useContent());
  const project = hero?.project;
  const title = project ? localized(project, 'title', lang) : '';
  const location = project ? localized(project, 'location', lang) : '';
  const alt = hero
    ? localized(hero.image, 'alt', lang) ||
      (project ? t('portfolio.cover_alt', { title, location }) : 'Master Space LLC')
    : '';

  return (
    <section
      id="inicio"
      className="on-dark bg-ms-black bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgb(0 0 0 / 0.6), rgb(0 0 0 / 0.6)), url(${texture})`,
      }}
    >
      <div className="shell grid lg:min-h-svh lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="flex flex-col justify-center pt-28 pb-12 md:pt-36 lg:pb-20">
          <h1 className="font-display text-[clamp(2.4rem,5vw,4.75rem)] leading-[1.1]">
            {t('hero.headline')}
          </h1>
          <p className="text-ms-silver mt-6 max-w-[34rem] text-lg leading-relaxed md:mt-8 md:text-xl">
            {t('hero.lead')}
          </p>
          <div className="mt-9 flex flex-wrap gap-3 md:mt-11">
            <a href="#contacto" className="btn btn-primary">
              {t('hero.cta_secondary')}
            </a>
            <a href="#portafolio" className="btn btn-outline">
              {t('hero.cta')}
            </a>
          </div>
        </div>

        {hero && (
          <figure className="relative -mx-[clamp(1.25rem,4vw,3rem)] aspect-4/5 max-h-[80svh] overflow-hidden lg:mr-[calc(-1*max(clamp(1.25rem,4vw,3rem),(100vw-84rem)/2+3rem))] lg:ml-0 lg:aspect-auto lg:max-h-none">
            <img
              {...responsiveImage(hero.image, HERO_WIDTHS, HERO_RATIO)}
              sizes={HERO_SIZES}
              alt={alt}
              width={960}
              height={1200}
              fetchPriority="high"
              className="hero-reveal absolute inset-0 h-full w-full object-cover"
            />
            {/* Keeps the navbar readable over bright photos */}
            <div
              aria-hidden="true"
              className="from-ms-black/85 via-ms-black/55 absolute inset-x-0 top-0 hidden h-44 bg-linear-to-b to-transparent lg:block"
            />
            {project && (
              <figcaption className="bg-ms-black absolute bottom-0 left-0 px-5 py-3 text-base">
                {title}, {location}
              </figcaption>
            )}
          </figure>
        )}
      </div>
    </section>
  );
}
