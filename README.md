# MasterSpace

Dark luxurious single-page website for **MasterSpace LLC** — a Puerto Rico construction & architectural finishes firm.

## Tech Stack

- **Frontend**: React 19, TypeScript (strict), Vite 7
- **Styling**: Tailwind CSS v4 with custom `@theme` tokens
- **CMS**: Sanity Studio (embedded at `/admin`)
- **i18n**: react-i18next — Spanish (default) & English
- **Package Manager**: pnpm

## Getting Started

```bash
pnpm install
pnpm dev
```

- Site: `http://localhost:5173/`
- Sanity Studio: `http://localhost:5173/admin`

## Commands

| Command        | Description                   |
| -------------- | ----------------------------- |
| `pnpm dev`     | Start dev server              |
| `pnpm build`   | Type-check + production build |
| `pnpm lint`    | Run ESLint                    |
| `pnpm preview` | Preview production build      |

## Project Structure

```
src/
  components/
    sections/       # Hero, Services, About, Portfolio, etc.
    ui/             # Reusable UI components (shadcn/ui)
  hooks/            # use-theme, use-scroll-spy, use-scrolled
  i18n/             # Translation files (es.json, en.json)
  lib/              # Utilities, Sanity client, constants
  main.tsx          # Entry point — routes / vs /admin
  App.tsx           # Main site layout
sanity/
  schemas/          # Sanity document schemas
  components/       # Custom Studio components (logo)
  desk-structure.ts # Sidebar structure with icons
  theme.ts          # Studio theme (buildTheme from @sanity/ui)
sanity.config.ts    # Sanity Studio configuration
```

## CMS

Sanity Studio is embedded directly in the app at `/admin`. No separate process needed — `pnpm dev` serves both the site and Studio.

**Schemas**: project, service, certification, testimonial — all with bilingual fields (ES/EN).

**Theming**: Custom Studio theme using `@sanity/ui` `buildTheme` with orange primary hue and light/dark mode support. MasterSpace logo in the navbar.

## Brand

- **Palette**: Dark monochromatic with warm gold accents
- **Accent**: `#C9A96E`
- **Fonts**: PT Serif Caption (display), Caudex (body), Inter (utility)

## Environment Variables

| Variable                 | Description                            |
| ------------------------ | -------------------------------------- |
| `VITE_SANITY_PROJECT_ID` | Sanity project ID                      |
| `VITE_SANITY_DATASET`    | Sanity dataset (default: `production`) |

## Deployment

Netlify (`netlify.toml`) serves the prerendered `/` and `/en/`, routes `/admin/*` to the Studio and returns `404.html` for anything else.

The build bakes Sanity content into the HTML. Visitors get CMS edits right away, but search engines see them after the next deploy: create a Netlify **build hook** and add it as a [Sanity webhook](https://www.sanity.io/manage) so publishing triggers a deploy. Add your production domain to the Sanity CORS origins with credentials enabled.
