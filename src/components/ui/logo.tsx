import logoUrl from '@/assets/logo.svg?url';
import { cn } from '@/lib/utils';

/** Decorative: name it from the parent link. Fills use `currentColor`; size with a width class. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 4096 2632.848" aria-hidden="true" className={cn('h-auto', className)}>
      <use href={`${logoUrl}#logo`} />
    </svg>
  );
}
