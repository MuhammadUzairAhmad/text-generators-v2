import { SUPPORTED_LOCALES } from "@/lib/i18n/config";
import { absoluteUrl, isPublicSite, siteUrl } from "@/lib/metadata";

export const SITEMAP_CACHE_CONTROL =
  "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400";
export const STATIC_SITEMAP_FILENAME = "static.xml";
const STATIC_LAST_MODIFIED = "2026-11-30T00:00:00.000Z";

export interface SitemapUrlEntry {
  url: string;
  lastModified?: string;
  changeFrequency?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: number;
}

// Phase 1: Index only live informational core pages (tools are added here phase-by-phase).
export const CORE_STATIC_PATHS = [
  "/",
  "/about",
  "/privacy",
  "/contact",
] as const;

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function getPublicSiteOrigin(): string | null {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured !== undefined) {
    try {
      const parsed = new URL(configured);
      if (
        ["http:", "https:"].includes(parsed.protocol) &&
        !["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname)
      ) {
        return parsed.origin;
      }
      return null;
    } catch {
      return null;
    }
  }
  return isPublicSite ? siteUrl.origin : null;
}

function buildPublicSitemapUrl(path: string, origin: string): string {
  const normalizedPathname = new URL(absoluteUrl(path)).pathname;
  return new URL(normalizedPathname, origin).toString();
}

export function getChildSitemapUrls(): string[] {
  const origin = getPublicSiteOrigin();
  if (!origin) return [];
  return [buildPublicSitemapUrl(`/sitemaps/${STATIC_SITEMAP_FILENAME}`, origin)];
}

export function buildStaticSitemapEntries(): SitemapUrlEntry[] {
  const origin = getPublicSiteOrigin();
  if (!origin) return [];

  const entries: SitemapUrlEntry[] = [];

  for (const path of CORE_STATIC_PATHS) {
    const clean = path === "/" ? "" : path.replace(/^\/+|\/+$/g, "");

    for (const loc of SUPPORTED_LOCALES) {
      const pageUrl =
        loc === "en"
          ? buildPublicSitemapUrl(clean ? `/${clean}/` : "/", origin)
          : buildPublicSitemapUrl(clean ? `/${loc}/${clean}/` : `/${loc}/`, origin);

      entries.push({
        url: pageUrl,
        lastModified: STATIC_LAST_MODIFIED,
        changeFrequency: path === "/" ? "weekly" : "monthly",
        priority: Number(
          ((path === "/" ? 1.0 : 0.8) * (loc === "en" ? 1.0 : 0.9)).toFixed(2),
        ),
      });
    }
  }

  return entries;
}

export function renderSitemapIndexXml(sitemapUrls: string[]): string {
  const rows = sitemapUrls
    .map((url) => `  <sitemap>\n    <loc>${escapeXml(url)}</loc>\n  </sitemap>`)
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...(rows ? [rows] : []),
    "</sitemapindex>",
    "",
  ].join("\n");
}

export function renderUrlSetXml(entries: SitemapUrlEntry[]): string {
  const rows = entries
    .map((entry) => {
      const lines = [`    <loc>${escapeXml(entry.url)}</loc>`];
      if (entry.lastModified) {
        lines.push(`    <lastmod>${escapeXml(entry.lastModified)}</lastmod>`);
      }
      if (entry.changeFrequency) {
        lines.push(`    <changefreq>${entry.changeFrequency}</changefreq>`);
      }
      if (typeof entry.priority === "number") {
        lines.push(`    <priority>${entry.priority}</priority>`);
      }
      return `  <url>\n${lines.join("\n")}\n  </url>`;
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...(rows ? [rows] : []),
    "</urlset>",
    "",
  ].join("\n");
}

export function createXmlResponse(xml: string): Response {
  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": SITEMAP_CACHE_CONTROL,
    },
  });
}
