# TextGenerators.online — Project Overview & Architecture

**TextGenerators.online** is a frontend-only, browser-first multilingual typography and text utility platform built with **Next.js 16 (App Router, Turbopack, React 19)**, **TypeScript**, and **Tailwind CSS v4**.

## 1. Visual Identity & Theme System (Locked Light Theme)

The UI adopts the exact light-mode editorial design system from `uzair-portfolio`:

- **Canvas (`--background`)**: `#fdfcf9`
- **Ink (`--foreground`)**: `#111522`
- **Surface (`--surface`)**: `#f2f3ed`
- **Muted (`--muted`)**: `#666974`
- **Border (`--border`)**: `#e8e8df`
- **Primary (`--primary`)**: `#304718` (`--primary-foreground`: `#ffffff`)
- **Accent (`--accent`)**: `#e8efd9` (`--accent-foreground`: `#304718`)
- **Focus Ring (`--ring`)**: `#45662c`
- **Typography**:
  - Sans (`--font-sans`): `@fontsource-variable/dm-sans`
  - Editorial Serif (`--font-serif`): `@fontsource/libre-baskerville` (regular & italic)
  - Handwriting Note (`--font-hand`): `@fontsource/caveat`

## 2. Multilingual Architecture (7 Languages)

Public routes support 7 locales with prefix-free canonical English URLs:

1. **English (`en`)** — Default (`/`), prefix-free (`/about/`, `/privacy/`, `/contact/`)
2. **Dutch (`nl`)** — `/nl/...`
3. **Spanish (`es`)** — `/es/...`
4. **French (`fr`)** — `/fr/...`
5. **Russian (`ru`)** — `/ru/...`
6. **Chinese (`zh`)** — `/zh/...`
7. **Arabic (`ar`)** — `/ar/...` (`dir="rtl"`)

`src/proxy.ts` rewrites prefix-free English paths to `/en/...`, permanently `301`-redirects `/en/...` to prefix-free paths, applies baseline security headers, and bypasses static/SEO endpoints (`/sitemap.xml`, `/sitemap/*`, `/robots.txt`, `/manifest.webmanifest`, `/opengraph-image/`).

## 3. Frontend Tool Rollout Schedule

To let search engines cleanly index the core site first, client-side tools roll out phase-by-phase:

- **Phase 1 (`docs/plans/done/phase-1-foundation-and-core-pages.md`)**: Light theme, 7-language routing, Home (upcoming tools showcase), About, Privacy, Contact, SEO sitemaps & `llms.txt`.
- **Phase 2 (`docs/plans/active/phase-2-core-unicode-tools.md`)**: Text Style Converter, Fancy Text Generator, Bracket & Boxed Text Generator.
- **Phase 3 (`docs/plans/active/phase-3-focused-style-pages.md`)**: Bold, Italic, Small Caps, Cursive focused tool landing pages.
- **Phase 4 (`docs/plans/active/phase-4-glitch-and-cursed-studio.md`)**: Glitch Text Generator (+ client-side GIF export) & Cursed Text Generator.
- **Phase 5 (`docs/plans/active/phase-5-signature-and-hashtag-tools.md`)**: Signature Generator (62 fonts + drawn pad) & Hashtag Generator.
