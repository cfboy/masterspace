import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Gallery, type GalleryItem } from '@/components/ui/gallery';
import { useLang } from '@/i18n';
import { useContent } from '@/lib/content-context';
import { imagesOf, isVideo, localized, responsiveImage } from '@/lib/sanity';
import { cn } from '@/lib/utils';

/** Desktop rows alternate two wide + three narrow projects, and always end on a full row. */
function columnSpans(total: number): number[] {
  const rows = [
    [7, 5],
    [4, 4, 4],
    [5, 7],
    [4, 4, 4],
  ];
  const spans: number[] = [];
  for (let r = 0; spans.length < total; r++) {
    const left = total - spans.length;
    if (left === 1) spans.push(12);
    else if (left === 2 || left === 4) spans.push(...rows[r % 4 === 2 ? 2 : 0]);
    else spans.push(...rows[r % 4]);
  }
  return spans;
}

const SPAN_CLASS: Record<number, string> = {
  4: 'lg:col-span-4',
  5: 'lg:col-span-5',
  7: 'lg:col-span-7',
  12: 'lg:col-span-12',
};

export function Portfolio() {
  const { t } = useTranslation();
  const lang = useLang();
  const { projects } = useContent();
  const [gallery, setGallery] = useState<GalleryItem | null>(null);
  const spans = columnSpans(projects.length);

  return (
    <section id="portafolio" aria-labelledby="portafolio-title" className="bg-card section-space">
      <div className="shell">
        <h2 id="portafolio-title" className="font-display text-3xl leading-tight md:text-5xl">
          {t('portfolio.title')}
        </h2>
        <p className="text-muted-foreground mt-4 text-lg">{t('portfolio.subtitle')}</p>

        <ul className="mt-12 grid gap-x-4 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-12 lg:gap-x-5 lg:gap-y-14">
          {projects.map((project, i) => {
            const title = localized(project, 'title', lang);
            const location = localized(project, 'location', lang);
            const album = project.album ?? [];
            const photos = imagesOf(album).length;
            const videos = album.filter(isVideo).length;
            const span = spans[i];

            return (
              <li key={project._id} className={cn('group relative', SPAN_CLASS[span])}>
                <div className="bg-secondary relative aspect-4/3 overflow-hidden lg:aspect-auto lg:h-[clamp(20rem,30vw,29rem)]">
                  <img
                    {...responsiveImage(project.cover, [400, 640, 960, 1400], span > 5 ? 3 / 2 : 1)}
                    sizes={`(min-width: 1024px) ${Math.round((span / 12) * 94)}vw, (min-width: 640px) 46vw, 92vw`}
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
