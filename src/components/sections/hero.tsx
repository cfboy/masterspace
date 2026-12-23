import { useTranslation } from 'react-i18next';

export function Hero() {
  const { t } = useTranslation();

  return (
    <section
      id="inicio"
      className="on-dark hero-texture bg-ms-black relative flex min-h-svh overflow-hidden"
    >
      {/* Decorative marks: monogram, left rule and scroll line */}
      <span
        aria-hidden="true"
        className="font-display text-ms-white pointer-events-none absolute right-[-0.02em] bottom-[-0.08em] hidden text-[22vw] leading-none opacity-[0.035] select-none lg:block"
      >
        MS
      </span>
      <div
        aria-hidden="true"
        className="bg-ms-gold/30 absolute inset-y-0 left-[clamp(0.6rem,2vw,1.5rem)] hidden w-px md:block"
      />
      <div
        aria-hidden="true"
        className="bg-ms-gold/40 absolute bottom-0 left-1/2 h-12 w-px md:h-16"
      />

      <div className="shell hero-rise relative flex flex-col items-center justify-center pt-24 pb-20 text-center md:items-start md:justify-end md:pt-32 md:pb-28 md:text-left">
        <p className="text-primary mb-6 flex items-center gap-4 font-sans text-sm leading-relaxed tracking-[0.12em] uppercase md:mb-8 md:tracking-[0.2em]">
          <span aria-hidden="true" className="bg-primary hidden h-px w-10 shrink-0 md:block" />
          {t('hero.tagline')}
        </p>
        <h1 className="font-display max-w-4xl text-[clamp(2.5rem,7vw,6rem)] leading-[1.08]">
          {t('hero.headline')}
        </h1>
        <div className="mt-10 flex flex-wrap justify-center gap-3 md:mt-14 md:justify-start">
          <a href="#portafolio" className="btn btn-primary">
            {t('hero.cta')}
          </a>
          <a href="#contacto" className="btn btn-outline">
            {t('hero.cta_secondary')}
          </a>
        </div>
      </div>
    </section>
  );
}
