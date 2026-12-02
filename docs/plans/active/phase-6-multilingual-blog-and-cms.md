# Phase 6: Multilingual Blog, Admin CMS & Blog Sitemaps (Week 6)

**Status:** Planned

## Scope

1. Port public Blog portal (`/blogs/`, `/blogs/[slug]/`) with TipTap HTML renderer, Table of Contents, reading time, FAQs schema, and reader comments.
2. Port `/admin/` dashboard + NestJS backend integration (JWT auth, Cloudinary cover uploads, Google Gemini 7-language translation sync).
3. Activate per-language blog sitemaps (`/sitemaps/blogs-{lang}.xml`) in `src/app/sitemaps/[file]/route.ts`.
