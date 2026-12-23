# MasterSpace Website

## Project Overview

MasterSpace LLC company website — a dark luxurious single-page site for a Puerto Rico construction & architectural finishes firm.

## Tech Stack

- React 19 + TypeScript (strict mode)
- Vite 7 with `@tailwindcss/vite`
- Tailwind CSS v4 with custom `@theme` tokens
- CSS-only motion (no animation library on the public site)
- shadcn/ui (new-york style) for components
- react-i18next for bilingual support (ES/EN)
- Sanity CMS (embedded Studio at `/admin`)
- pnpm as package manager

## Commands

- `pnpm dev` — Start dev server (site at `/` and `/en/`, Studio at `/admin`)
- `pnpm build` — Type-check + production build + prerender (needs network access to Sanity)
- `pnpm lint` — ESLint
- `pnpm preview` — Preview production build

## Architecture

Single-page scroll site with sections: Hero, Services, Portfolio, About, Certifications, Contact, Footer (Testimonials exists but is not mounted).

Two Vite entries keep the Studio out of the public bundle: `index.html` → `src/main.tsx` (site) and `admin/index.html` → `src/admin.tsx` (Studio at `/admin`). Do not add `manualChunks` that group Sanity: it pulled the whole Studio into the public site before.

**Prerendering**: `scripts/prerender.mjs` renders `/` (es) and `/en/` (en) with live Sanity content into `dist/`, plus `404.html` and `sitemap.xml`. The browser hydrates that HTML and then checks Sanity for newer content. Components must be SSR-safe (no `window` during render).

**SEO**: title, description, canonical, hreflang, Open Graph and JSON-LD live in `src/seo/head.ts`.

## CMS (Sanity)

- **Studio route**: `/admin`
- **Project ID**: `ls1g2tok`
- **Dataset**: `production`
- **Config**: `sanity.config.ts` (basePath: `/admin`)
- **Schemas**: `sanity/schemas/` — project, service, certification, testimonial
- **Structure**: `sanity/desk-structure.ts` — organized sidebar with icons
- **Theme**: `sanity/theme.ts` — `@sanity/ui` `buildTheme` with orange primary hue, supports light/dark mode
- **Logo**: `sanity/components/StudioLogo.tsx` — custom MasterSpace logo in Studio navbar
- **Data**: `src/lib/sanity.ts` — one GROQ query for the whole site, responsive image helper, localized content helpers
- **Data hook**: `useContent()` from `src/lib/content-context.ts`

## Brand Identity

- **Colors**: Dark monochromatic palette with warm gold accents (`--color-ms-*` tokens)
- **Fonts**: PT Serif Caption (display), Caudex (body), Inter (utility)
- **Default theme**: Dark mode
- **Accent**: Gold `#C9A96E`

## Path Alias

`@/` maps to `./src/`

## i18n

- Default language: Spanish (es)
- Translation files: `src/i18n/{es,en}.json`
- The URL decides the language: `/` Spanish, `/en/` English (`LANG_PATHS` in `src/i18n/index.ts`)

## Environment Variables

- `VITE_SANITY_PROJECT_ID` — Sanity project ID
- `VITE_SANITY_DATASET` — Sanity dataset (defaults to `production`)

## Conventions

- Use `cn()` from `@/lib/utils` for conditional class merging
- Use CSS custom properties (`var(--background)`, etc.) for theme-aware colors
- Use Tailwind brand tokens (`bg-ms-gold`, `text-ms-pearl`, etc.) for brand colors
- Animations use `--ease-luxury` cubic-bezier timing and respect `prefers-reduced-motion`
- Layout utilities in `src/index.css`: `shell`, `section-space`, `btn` + `btn-primary`/`btn-outline`, `field`, `link-underline`, `on-dark`
- Gold text on light surfaces uses `--primary` (`ms-bronze` in light mode), never `ms-gold`: it fails contrast
- Design work: use the `/impeccable` skill
