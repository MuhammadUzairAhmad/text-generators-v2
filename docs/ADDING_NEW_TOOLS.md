# Guide: Promoting a Planned Tool to Live

When moving a tool from the Home **Upcoming Tools Roadmap** into production during Phases 2–5:

1. **Check Active Plan**: Move or update the corresponding plan file in `docs/plans/active/`.
2. **Route & Trailing Slash**: Create the tool under `src/app/[lang]/<tool-slug>/page.tsx` (matching canonical kebab-case slugs from `TextGenerators.online`).
3. **7-Language Content**: Add full dictionary entries (`title`, `shortTitle`, `description`, `eyebrow`, `heading`, `intro`, FAQs, and editorial copy) across all 7 locales (`en`, `nl`, `es`, `fr`, `ru`, `zh`, `ar`).
4. **Update Roadmap Status**: Change the tool item in `src/content/roadmap.ts` from `status: "planned"` to `status: "live"` with its live `href`, so the Home page card automatically becomes clickable.
5. **Navigation & Sitemap**:
   - Add the tool link to `Header` / navigation menu and `Footer`.
   - Register the tool path in `src/lib/sitemaps.ts` (`CORE_STATIC_PATHS`) so `/sitemap/main.xml` (English root) and `/sitemap/{nl,es,zh,fr,ru,ar}.xml` include all 7 localized URLs.
   - Add `BreadcrumbList` + `WebApplication` JSON-LD and `hreflang` alternates via `createMetadata()`.
6. **Verify & Archive Plan**:
   - Run `npm run typecheck`, `npm run lint`, and `npm run build`.
   - When the phase is complete, move its plan markdown file from `docs/plans/active/` to `docs/plans/done/`.
