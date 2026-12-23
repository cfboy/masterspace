import { createImageUrlBuilder } from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url';

// Public identifiers (also in sanity.config.ts) — safe defaults for builds without env vars
const PROJECT_ID = import.meta.env.VITE_SANITY_PROJECT_ID || 'ls1g2tok';
const DATASET = import.meta.env.VITE_SANITY_DATASET || 'production';
const API_VERSION = '2025-03-14';

const builder = createImageUrlBuilder({ projectId: PROJECT_ID, dataset: DATASET });

export function urlFor(source: SanityImageSource) {
  return builder.image(source).auto('format').quality(75);
}

/** Responsive `src` + `srcSet`. `ratio` (width / height) crops around the CMS hotspot. */
export function responsiveImage(source: SanityImageSource, widths: number[], ratio?: number) {
  const url = (w: number) => {
    const image = urlFor(source).width(w);
    return (ratio ? image.height(Math.round(w / ratio)).fit('crop') : image.fit('max')).url();
  };
  return {
    src: url(widths[Math.floor(widths.length / 2)]),
    srcSet: widths.map((w) => `${url(w)} ${w}w`).join(', '),
  };
}

// ---------- i18n helper ----------

export type Lang = 'es' | 'en';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function localized(doc: any, field: string, lang: Lang): string {
  return ((doc[`${field}_${lang}`] as string) || (doc[`${field}_es`] as string) || '').trim();
}

// ---------- Types ----------

export interface SanityProject {
  _id: string;
  key: string;
  title_es: string;
  title_en: string;
  location_es: string;
  location_en: string;
  cover: SanityMediaItem;
  album: SanityMediaItem[] | null;
}

export interface SanityService {
  _id: string;
  key: string;
  title_es: string;
  title_en: string;
  description_es: string;
  description_en: string;
  media: SanityMediaItem[] | null;
}

export interface SanityMediaItem {
  _type: 'image' | 'file';
  asset: {
    _ref?: string;
    url?: string;
  };
  alt_es?: string;
  alt_en?: string;
}

export interface SanityCertification {
  _id: string;
  key: string;
  title_es: string;
  title_en: string;
  institution_es: string;
  institution_en: string;
  description_es: string;
  description_en: string;
}

export interface SanityTestimonial {
  _id: string;
  name: string;
  project_es: string;
  project_en: string;
  quote_es: string;
  quote_en: string;
}

export interface SanityBusinessInfo {
  phone: string;
  email: string;
  location: string;
  instagram?: string;
  facebook?: string;
  founderName: string;
  founderRole_es: string;
  founderRole_en: string;
  founderImage?: SanityImageSource;
  heroImage?: SanityMediaItem;
  yearsExperience: number;
  projectsCompleted: number;
}

export interface SiteContent {
  projects: SanityProject[];
  services: SanityService[];
  certifications: SanityCertification[];
  business: SanityBusinessInfo;
  /** Most recent edit in the CMS — used as sitemap `lastmod` */
  updatedAt: string | null;
}

// ---------- Defaults (fallback when CMS is empty) ----------

export const DEFAULT_BUSINESS_INFO: SanityBusinessInfo = {
  phone: '(787) 546-7168',
  email: 'masterspacellc@gmail.com',
  location: 'Puerto Rico',
  instagram: 'https://www.instagram.com/masterspacellc/',
  facebook: 'https://www.facebook.com/masterspacellc/',
  founderName: 'Benjamin Negrón',
  founderRole_es: 'Fundador & Director',
  founderRole_en: 'Founder & Director',
  yearsExperience: 10,
  projectsCompleted: 200,
};

// ---------- Query ----------

const MEDIA = `{
  _type, alt_es, alt_en,
  _type == "image" => { asset, hotspot, crop },
  _type == "file" => { "asset": { "url": asset->url } }
}`;

const CONTENT_QUERY = `{
  "projects": *[_type == "project"] | order(orderRank asc) {
    _id, key, title_es, title_en, location_es, location_en, cover, album[] ${MEDIA}
  },
  "services": *[_type == "service"] | order(orderRank asc) {
    _id, key, title_es, title_en, description_es, description_en, media[] ${MEDIA}
  },
  "certifications": *[_type == "certification"] | order(orderRank asc) {
    _id, key, title_es, title_en, institution_es, institution_en, description_es, description_en
  },
  "business": *[_type == "businessInfo" && _id == "businessInfo"][0] {
    phone, email, location, instagram, facebook,
    founderName, founderRole_es, founderRole_en, founderImage, heroImage,
    yearsExperience, projectsCompleted
  },
  "updatedAt": *[_type in ["project", "service", "certification", "businessInfo"]]
    | order(_updatedAt desc)[0]._updatedAt
}`;

/** Plain fetch against the public CDN keeps the Sanity client out of the public bundle. */
export async function fetchContent(): Promise<SiteContent> {
  const query = encodeURIComponent(CONTENT_QUERY.replace(/\s+/g, ' '));
  const res = await fetch(
    `https://${PROJECT_ID}.apicdn.sanity.io/v${API_VERSION}/data/query/${DATASET}?query=${query}&perspective=published`
  );
  if (!res.ok) throw new Error(`Sanity responded ${res.status}`);
  const { result } = (await res.json()) as { result: SiteContent };
  return { ...result, business: result.business ?? DEFAULT_BUSINESS_INFO };
}

export const EMPTY_CONTENT: SiteContent = {
  projects: [],
  services: [],
  certifications: [],
  business: DEFAULT_BUSINESS_INFO,
  updatedAt: null,
};

// ---------- Media helpers ----------

export const isVideo = (item: SanityMediaItem) => item._type === 'file';

export const imagesOf = (media: SanityMediaItem[] | null | undefined) =>
  (media ?? []).filter((m) => !isVideo(m) && m.asset);

export function heroImageOf({ business, projects }: SiteContent) {
  if (business.heroImage?.asset) return { image: business.heroImage, project: null };
  const project = projects.find((p) => p.key.trim() === 'Microcement') ?? projects[0];
  return project ? { image: project.cover, project } : null;
}

export const HERO_WIDTHS = [480, 720, 960, 1280];
export const HERO_RATIO = 4 / 5;
export const HERO_SIZES = '(min-width: 1024px) 42vw, 100vw';

export const telHref = (phone: string) =>
  `tel:+1${phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '')}`;
