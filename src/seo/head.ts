import { LANG_PATHS } from '@/i18n';
import {
  HERO_RATIO,
  HERO_SIZES,
  HERO_WIDTHS,
  type Lang,
  type SiteContent,
  heroImageOf,
  localized,
  responsiveImage,
  telHref,
  urlFor,
} from '@/lib/sanity';

const ORIGIN = 'https://masterspacellc.com';
const OG_IMAGE = `${ORIGIN}/og-image-custom.jpg`;
const BUSINESS_ID = `${ORIGIN}/#business`;
const WEBSITE_ID = `${ORIGIN}/#website`;

const META: Record<Lang, { title: string; description: string; ogLocale: string; ogAlt: string }> =
  {
    es: {
      title: 'Construcción y Microcemento en Puerto Rico | Master Space LLC',
      description:
        'Construcción, remodelación y acabados en Puerto Rico: microcemento, estuco veneciano y revestimientos. Mira nuestros proyectos y solicita tu cotización.',
      ogLocale: 'es_PR',
      ogAlt: 'Logo de Master Space LLC, Modern Design',
    },
    en: {
      title: 'Construction & Microcement in Puerto Rico | Master Space LLC',
      description:
        'Construction, remodeling and finishes in Puerto Rico: microcement, Venetian plaster and specialty coatings. See our projects and request a quote.',
      ogLocale: 'en_US',
      ogAlt: 'Master Space LLC logo, Modern Design',
    },
  };

const LANGS = Object.keys(LANG_PATHS) as Lang[];
const urlOf = (lang: Lang) => ORIGIN + LANG_PATHS[lang];

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function buildSchema(lang: Lang, content: SiteContent) {
  const { business: biz, services, certifications } = content;
  const { title, description } = META[lang];
  const url = urlOf(lang);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'GeneralContractor',
        '@id': BUSINESS_ID,
        name: 'Master Space LLC',
        alternateName: ['MasterSpace LLC', 'Master Space LLC - Modern Design'],
        description,
        url: `${ORIGIN}/`,
        telephone: telHref(biz.phone).slice(4),
        email: biz.email,
        logo: { '@type': 'ImageObject', url: `${ORIGIN}/icon-512.png`, width: 512, height: 512 },
        image: [
          ...content.projects.slice(0, 3).map((p) => urlFor(p.cover).width(1200).url()),
          OG_IMAGE,
        ],
        priceRange: '$$',
        address: { '@type': 'PostalAddress', addressRegion: 'PR', addressCountry: 'US' },
        areaServed: { '@type': 'AdministrativeArea', name: 'Puerto Rico' },
        sameAs: [biz.instagram, biz.facebook].filter(Boolean),
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: telHref(biz.phone).slice(4),
          email: biz.email,
          availableLanguage: ['es', 'en'],
        },
        founder: {
          '@type': 'Person',
          name: biz.founderName,
          jobTitle: localized(biz, 'founderRole', lang),
        },
        hasCredential: certifications.map((c) => ({
          '@type': 'EducationalOccupationalCredential',
          name: localized(c, 'title', lang),
          description: localized(c, 'description', lang),
        })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: lang === 'es' ? 'Servicios' : 'Services',
          itemListElement: services.map((s) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: localized(s, 'title', lang),
              description: localized(s, 'description', lang),
              provider: { '@id': BUSINESS_ID },
              areaServed: 'Puerto Rico',
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${ORIGIN}/`,
        name: 'Master Space LLC',
        inLanguage: LANGS,
        publisher: { '@id': BUSINESS_ID },
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: lang,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': BUSINESS_ID },
        ...(content.updatedAt && { dateModified: content.updatedAt }),
      },
    ],
  };
}

export function buildHead(lang: Lang, content: SiteContent): string {
  const { title, description, ogLocale, ogAlt } = META[lang];
  const url = urlOf(lang);
  const hero = heroImageOf(content);
  const heroSet = hero && responsiveImage(hero.image, HERO_WIDTHS, HERO_RATIO);
  const property = (name: string, value: string) =>
    `<meta property="${name}" content="${esc(value)}" />`;
  const named = (name: string, value: string) => `<meta name="${name}" content="${esc(value)}" />`;

  return [
    `<title>${esc(title)}</title>`,
    named('description', description),
    named('robots', 'index, follow, max-image-preview:large'),
    `<link rel="canonical" href="${url}" />`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${urlOf(l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${urlOf('es')}" />`,
    heroSet &&
      `<link rel="preload" as="image" href="${esc(heroSet.src)}" imagesrcset="${esc(heroSet.srcSet)}" imagesizes="${esc(HERO_SIZES)}" fetchpriority="high" />`,
    property('og:type', 'website'),
    property('og:site_name', 'Master Space LLC'),
    property('og:url', url),
    property('og:title', title),
    property('og:description', description),
    property('og:locale', ogLocale),
    ...LANGS.filter((l) => l !== lang).map((l) =>
      property('og:locale:alternate', META[l].ogLocale)
    ),
    property('og:image', OG_IMAGE),
    property('og:image:type', 'image/jpeg'),
    property('og:image:width', '1200'),
    property('og:image:height', '630'),
    property('og:image:alt', ogAlt),
    named('twitter:card', 'summary_large_image'),
    named('twitter:site', '@masterspacellc'),
    `<script type="application/ld+json">${JSON.stringify(buildSchema(lang, content)).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');
}

export function buildSitemap(content: SiteContent): string {
  const lastmod = (content.updatedAt ?? new Date().toISOString()).slice(0, 10);
  const alternates = [...LANGS.map((l) => [l, urlOf(l)]), ['x-default', urlOf('es')]].map(
    ([l, href]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${href}" />`
  );
  const images = content.projects.map(
    (p) =>
      `    <image:image><image:loc>${esc(urlFor(p.cover).width(1600).url())}</image:loc></image:image>`
  );
  const urls = LANGS.map((l) =>
    [
      '  <url>',
      `    <loc>${urlOf(l)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      ...alternates,
      ...images,
      '  </url>',
    ].join('\n')
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`;
}
