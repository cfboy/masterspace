import { useTranslation } from 'react-i18next';

import { useLang } from '@/i18n';
import { type SanityTestimonial, localized } from '@/lib/sanity';

/**
 * Not mounted yet (see App.tsx). To publish it, add testimonials to CONTENT_QUERY in
 * src/lib/sanity.ts and pass them in.
 */
export function Testimonials({ testimonials }: { testimonials: SanityTestimonial[] }) {
  const { t } = useTranslation();
  const lang = useLang();
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonios" aria-labelledby="testimonios-title" className="section-space">
      <div className="shell">
        <h2 id="testimonios-title" className="font-display text-3xl leading-tight md:text-5xl">
          {t('nav.testimonials')}
        </h2>
        <ul className="mt-12 space-y-12">
          {testimonials.map((item) => (
            <li key={item._id}>
              <blockquote className="font-display max-w-4xl text-2xl leading-snug md:text-3xl">
                &ldquo;{localized(item, 'quote', lang)}&rdquo;
              </blockquote>
              <p className="text-primary mt-4 text-lg">{item.name}</p>
              <p className="text-muted-foreground">{localized(item, 'project', lang)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
