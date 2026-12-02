# Phase 2: Core Unicode Text Engines (Week 2)

**Status:** Planned (Pending Phase 1 Indexing)

## Scope

1. Port pure client-side Unicode transformation library (`src/lib/text/`) and shared copy/editor primitives (`TextWorkspace`, `TextStyleCard`, `CopyButton`) styled with the Phase 1 light theme.
2. Launch 3 flagship converter tools across all 7 languages:
   - `/text-style-converter/` — 158 Unicode styles, category tabs, search, casing/spacing/reverse controls.
   - `/fancy-text-generator/` — 88 decorative bio styles, wings/clan tags, kaomoji, and localized search.
   - `/bracket-and-boxed-text-generator/` — 26 per-character brackets + 6 multi-line ASCII banners.
3. Promote these 3 tools in `src/content/roadmap.ts`, header/footer navigation, and `sitemaps/static.xml`.
