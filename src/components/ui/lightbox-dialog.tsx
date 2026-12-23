import { useTranslation } from 'react-i18next';

import Lightbox from 'yet-another-react-lightbox';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import 'yet-another-react-lightbox/plugins/captions.css';
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails';
import 'yet-another-react-lightbox/plugins/thumbnails.css';
import Video from 'yet-another-react-lightbox/plugins/video';
import 'yet-another-react-lightbox/styles.css';

import { type SanityMediaItem, isVideo, localized, responsiveImage, urlFor } from '@/lib/sanity';

import type { GalleryItem } from './gallery';

export default function LightboxDialog({
  gallery,
  onClose,
}: {
  gallery: GalleryItem;
  onClose: () => void;
}) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as 'es' | 'en';
  const { title, detail, media, index = 0 } = gallery;

  const slides = media.map((item: SanityMediaItem, i) => {
    const position = t('gallery.position', { current: i + 1, total: media.length });
    const caption = { title, description: detail ? `${detail}, ${position}` : position };
    if (isVideo(item)) {
      return {
        type: 'video' as const,
        sources: [{ src: item.asset.url ?? '', type: 'video/mp4' }],
        ...caption,
      };
    }
    return {
      src: urlFor(item).width(1600).fit('max').url(),
      thumbnail: responsiveImage(item, [240], 3 / 2).src,
      alt: localized(item, 'alt', lang) || `${title}, ${position}`,
      ...caption,
    };
  });

  return (
    <Lightbox
      open
      close={onClose}
      index={index}
      slides={slides}
      plugins={[Captions, Thumbnails, Video]}
      video={{ controls: true, playsInline: true }}
      labels={{
        Lightbox: `${t('gallery.label')}: ${title}`,
        'Photo gallery': t('gallery.label'),
        Previous: t('gallery.previous'),
        Next: t('gallery.next'),
        Close: t('gallery.close'),
      }}
    />
  );
}
