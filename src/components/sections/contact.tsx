import { type SyntheticEvent, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ExternalLink } from '@/components/ui/external-link';
import { useLang } from '@/i18n';
import { useContent } from '@/lib/content-context';
import { localized, telHref } from '@/lib/sanity';

type Status = 'idle' | 'sending' | 'sent' | 'error';

interface ContactProps {
  service: string;
  onServiceChange: (serviceKey: string) => void;
}

const FIELDS = [
  { name: 'name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', type: 'tel', autoComplete: 'tel', required: false },
] as const;

export function Contact({ service, onServiceChange }: ContactProps) {
  const { t } = useTranslation();
  const lang = useLang();
  const { services, business: biz } = useContent();
  const [status, setStatus] = useState<Status>('idle');
  const successRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (status === 'sent') successRef.current?.focus();
  }, [status]);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const formData = new FormData(e.currentTarget);
    setStatus('sending');

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const details = [
    { label: t('contact.phone_label'), text: biz.phone, href: telHref(biz.phone) },
    { label: t('contact.email_label'), text: biz.email, href: `mailto:${biz.email}` },
    { label: t('contact.location_label'), text: biz.location },
  ];

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="section-space">
      <div className="shell grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div>
          <h2 id="contacto-title" className="font-display text-3xl leading-tight md:text-5xl">
            {t('contact.subtitle')}
          </h2>
          <dl className="mt-10 space-y-6">
            {details.map(({ label, text, href }) => (
              <div key={label}>
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-xl break-words">
                  {href ? (
                    <a href={href} className="link-underline inline-block py-1">
                      {text}
                    </a>
                  ) : (
                    text
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 flex flex-wrap gap-x-8 text-lg">
            {biz.instagram && (
              <ExternalLink href={biz.instagram} className="link-underline py-2">
                Instagram
              </ExternalLink>
            )}
            {biz.facebook && (
              <ExternalLink href={biz.facebook} className="link-underline py-2">
                Facebook
              </ExternalLink>
            )}
          </p>
        </div>

        <div className="bg-card border-border border p-6 md:p-10">
          {status === 'sent' ? (
            <p
              ref={successRef}
              tabIndex={-1}
              role="status"
              className="font-display text-2xl leading-snug outline-none"
            >
              {t('contact.success')}
            </p>
          ) : (
            // Registered with Netlify through the hidden form in index.html
            <form name="contact" method="POST" onSubmit={handleSubmit}>
              <input type="hidden" name="form-name" value="contact" />
              <p hidden>
                <label>
                  Don&apos;t fill this out: <input name="bot-field" tabIndex={-1} />
                </label>
              </p>

              <h3 className="font-display text-2xl leading-snug">{t('contact.form_heading')}</h3>
              <p className="text-muted-foreground mt-2 text-lg">{t('contact.form_subheading')}</p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {FIELDS.map(({ name, type, autoComplete, required }) => (
                  <div key={name} className={name === 'name' ? 'sm:col-span-2' : undefined}>
                    <label htmlFor={`contact-${name}`} className="mb-2 block text-lg">
                      {t(`contact.${name}`)}
                      {!required && (
                        <span className="text-muted-foreground"> {t('contact.optional')}</span>
                      )}
                    </label>
                    <input
                      id={`contact-${name}`}
                      name={name}
                      type={type}
                      autoComplete={autoComplete}
                      required={required}
                      className="field"
                    />
                  </div>
                ))}

                <div className="sm:col-span-2">
                  <label htmlFor="contact-service" className="mb-2 block text-lg">
                    {t('contact.service')}
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    required
                    value={service}
                    onChange={(e) => onServiceChange(e.target.value)}
                    className="field"
                  >
                    <option value="">{t('contact.select_service')}</option>
                    {services.map((s) => (
                      <option key={s._id} value={s.key}>
                        {localized(s, 'title', lang)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="mb-2 block text-lg">
                    {t('contact.message')}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    className="field resize-y"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn btn-primary mt-8 w-full sm:w-auto"
              >
                {t(status === 'sending' ? 'contact.sending' : 'contact.send')}
              </button>
              <p role="alert" className="text-destructive mt-4 text-lg empty:hidden">
                {status === 'error' && t('contact.error', { phone: biz.phone, email: biz.email })}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
