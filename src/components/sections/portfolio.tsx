import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Gallery, type GalleryItem } from '@/components/ui/gallery';
import { useLang } from '@/i18n';
import { useContent } from '@/lib/content-context';
import { imagesOf, isVideo, localized, responsiveImage } from '@/lib/sanity';

export function Portfolio() {
  const { t } = useTranslation();
  const lang = useLang();
  const { projects } = useContent();
  const [gallery, setGallery] = useState<GalleryItem | null>(null);

  return (
    <section id="portafolio" aria-labelledby="portafolio-title" className="section-space">
      <div className="shell">
        <h2 id="portafolio-title" className="font-display text-3xl leading-tight md:text-5xl">
          {t('portfolio.title')}
        </h2>
        <p className="text-muted-foreground mt-4 text-lg">{t('portfolio.subtitle')}</p>

        <ul className="mt-12 grid gap-x-4 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {projects.map((project) => {
            const title = localized(project, 'title', lang);
            const location = localized(project, 'location', lang);
            const album = project.album ?? [];
            const photos = imagesOf(album).length;
            const videos = album.filter(isVideo).length;

            return (
              <li key={project._id} className="group scroll-rise relative">
                <div className="bg-secondary relative aspect-4/3 overflow-hidden">
                  <img
                    {...responsiveImage(project.cover, [400, 640, 960], 4 / 3)}
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                    alt={
                      localized(project.cover, 'alt', lang) ||
                      t('portfolio.cover_alt', { title, location })
                    }
                    loading="lazy"
                    decoding="async"
                    className="ease-luxury absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl leading-snug">
                    {/* The button's hit area covers the whole card */}
                    <button
                      type="button"
                      onClick={() => setGallery({ title, detail: location, media: album })}
                      className="group-hover:text-primary focus-visible:after:outline-ring text-left transition-colors after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4"
                    >
                      {title}
                      <span className="sr-only">, {t('gallery.label')}</span>
                    </button>
                  </h3>
                  <p className="text-muted-foreground shrink-0 font-sans text-sm">
                    {photos > 0 && t('gallery.photos', { count: photos })}
                    {photos > 0 && videos > 0 && ', '}
                    {videos > 0 && t('gallery.videos', { count: videos })}
                  </p>
                </div>
                <p className="text-muted-foreground mt-1">{location}</p>
              </li>
            );
          })}
        </ul>
      </div>

      <Gallery gallery={gallery} onClose={() => setGallery(null)} />
    </section>
  );
}
