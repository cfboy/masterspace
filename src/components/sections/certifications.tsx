import { useTranslation } from 'react-i18next';

import { HardHat, type LucideIcon, PaintRoller, Sparkles } from 'lucide-react';

import { useLang } from '@/i18n';
import { useContent } from '@/lib/content-context';
import { type SanityCertification, localized } from '@/lib/sanity';
import { cn } from '@/lib/utils';

const ICONS: Record<string, LucideIcon> = { Sparkles, PaintRoller, HardHat };

function iconOf(icon: SanityCertification['icon']): LucideIcon {
  const name = typeof icon === 'object' ? icon?.name : icon;
  return ICONS[name?.replace(/^Lu/, '') ?? ''] ?? Sparkles;
}

export function Certifications() {
  const { t } = useTranslation();
  const lang = useLang();
  const { certifications } = useContent();

  return (
    <section
      id="certificaciones"
      aria-labelledby="certificaciones-title"
      className="bg-card section-space"
    >
      <div className="shell">
        <h2 id="certificaciones-title" className="font-display text-3xl leading-tight md:text-5xl">
          {t('certifications.title')}
        </h2>
        <ul className="mt-12 grid gap-6 md:mt-16 lg:grid-cols-3">
          {certifications.map((cert) => {
            const Icon = iconOf(cert.icon);
            return (
              <li
                key={cert._id}
                className={cn(
                  'border-border scroll-rise border bg-linear-to-br p-8 md:p-10',
                  cert.accent || 'from-ms-gold/10 to-transparent'
                )}
              >
                <Icon size={36} strokeWidth={1.5} aria-hidden="true" className="text-primary" />
                <h3 className="font-display mt-8 text-2xl leading-snug">
                  {localized(cert, 'title', lang)}
                </h3>
                <p className="text-primary mt-1 text-lg">{localized(cert, 'institution', lang)}</p>
                <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
                  {localized(cert, 'description', lang)}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
