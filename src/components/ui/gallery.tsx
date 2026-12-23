import { Suspense, lazy } from 'react';

import type { SanityMediaItem } from '@/lib/sanity';

export interface GalleryItem {
  title: string;
  detail?: string;
  media: SanityMediaItem[];
  index?: number;
}

// Loaded the first time someone opens a gallery
const LightboxDialog = lazy(() => import('./lightbox-dialog'));

export function Gallery({
  gallery,
  onClose,
}: {
  gallery: GalleryItem | null;
  onClose: () => void;
}) {
  if (!gallery) return null;
  return (
    <Suspense fallback={null}>
      <LightboxDialog gallery={gallery} onClose={onClose} />
    </Suspense>
  );
}
