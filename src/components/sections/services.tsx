import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Gallery, type GalleryItem } from '@/components/ui/gallery';
import { useLang } from '@/i18n';
import { useContent } from '@/lib/content-context';
import { imagesOf, localized, responsiveImage } from '@/lib/sanity';
import { cn } from '@/lib/utils';

export function Services({ onQuote }: { onQuote: (serviceKey: string) => void }) {
  const { t } = useTranslation();
  const lang = useLang();
  const { services } = useContent();
  const [gallery, setGallery] = useState<GalleryItem | null>(null);

  return (
    <section id="servicios" aria-labelledby="servicios-title" className="section-space">
      <div className="shell">
        <h2
          id="servicios-title"
          className="font-display max-w-3xl text-3xl leading-tight md:text-5xl"
        >
          {t('services.title')}
        </h2>
        <p className="text-muted-foreground mt-4 text-lg">{t('services.subtitle')}</p>

        <ul className="mt-12 md:mt-16">
          {services.map((service) => {
            const title = localized(service, 'title', lang);
            const media = service.media ?? [];
            const images = imagesOf(media);
            const open = (index: number) => setGallery({ title, media, index });

            return (
              <li
                key={service._id}
                className="border-border grid gap-8 border-t py-10 md:py-14 lg:grid-cols-[1fr_1.35fr] lg:gap-16"
              >
                <div className="flex flex-col items-start">
                  <h3 className="font-display text-2xl leading-snug md:text-3xl">{title}</h3>
                  <p className="text-muted-foreground mt-4 max-w-[60ch] text-lg leading-relaxed">
                    {localized(service, 'description', lang)}
                  </p>
                  <a
                    href="#contacto"
                    onClick={() => onQuote(service.key)}
                    className="text-primary link-underline mt-5 inline-flex min-h-11 items-center text-lg"
                  >
                    {t('services.quote')}
                    <span className="sr-only">: {title}</span>
                  </a>
                </div>

                {images.length > 0 && (
                  <div
                    className={cn(
                      'grid gap-2 md:gap-3',
                      images.length > 1 ? 'grid-cols-[1.7fr_1fr]' : 'grid-cols-1'
                    )}
                  >
                    {images.slice(0, 2).map((image, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => open(media.indexOf(image))}
                        className="group bg-secondary relative h-56 overflow-hidden sm:h-72 lg:h-80"
                      >
                        <img
                          {...responsiveImage(image, [320, 480, 720, 960], i === 0 ? 4 / 3 : 4 / 5)}
                          sizes={
                            i === 0
                              ? '(min-width: 1024px) 34vw, 60vw'
                              : '(min-width: 1024px) 20vw, 36vw'
                          }
                          alt={
                            localized(image, 'alt', lang) ||
                            t('services.photo_alt', { service: title, n: i + 1 })
                          }
                          loading="lazy"
                          decoding="async"
                          className="ease-luxury absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        {i === Math.min(images.length, 2) - 1 && (
                          <span className="bg-ms-black text-ms-white absolute right-0 bottom-0 px-4 py-2.5 text-base">
                            {t('gallery.view_photos', { count: images.length })}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <Gallery gallery={gallery} onClose={() => setGallery(null)} />
    </section>
  );
}
