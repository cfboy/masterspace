import { useTranslation } from 'react-i18next';

import { ChevronUp } from 'lucide-react';

import { useScrolled } from '@/hooks/use-scrolled';
import { cn } from '@/lib/utils';

export function ScrollToTop() {
  const { t } = useTranslation();
  const visible = useScrolled(1200);

  return (
    <a
      href="#inicio"
      aria-label={t('a11y.to_top')}
      className={cn(
        'bg-primary text-primary-foreground fixed right-4 bottom-4 z-30 grid size-12 place-items-center transition-[opacity,visibility] duration-200 md:right-6 md:bottom-6',
        !visible && 'invisible opacity-0'
      )}
    >
      <ChevronUp size={20} aria-hidden="true" />
    </a>
  );
}
