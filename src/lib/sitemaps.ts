import { SUPPORTED_LOCALES } from "@/lib/i18n/config";
import { absoluteUrl, isPublicSite, siteUrl } from "@/lib/metadata";

const SITEMAP_CACHE_CONTROL =
  "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400";
const STATIC_LAST_MODIFIED = "2026-11-30T00:00:00.000Z";

interface SitemapUrlEntry {
  url: string;
  lastModified?: string;
  changeFrequency?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: number;
}

// Phase 1: Index only live informational core pages (tools are added here as they launch).
const CORE_STATIC_PATHS = [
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

function getPublicSiteOrigin(request?: Request): string | null {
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
    } catch {
      // Fall through to local request origin check
    }
  } else if (isPublicSite) {
    return siteUrl.origin;
  }

  // Allow local sitemap inspection (e.g. http://localhost:3000/sitemap.xml) without a public domain
  if (request) {
    const reqUrl = new URL(request.url);
    const hostHeader = (request.headers.get("host") || reqUrl.host).split(":")[0];
    if (
      process.env.NODE_ENV !== "production" ||
      ["localhost", "127.0.0.1", "[::1]"].includes(hostHeader)
    ) {
      return `${reqUrl.protocol}//${request.headers.get("host") || reqUrl.host}`;
    }
  }

  return null;
}

function buildPublicSitemapUrl(path: string, origin: string): string {
  const normalizedPathname = new URL(absoluteUrl(path)).pathname;
  return new URL(normalizedPathname, origin).toString();
}

export function buildStaticSitemapEntries(request?: Request): SitemapUrlEntry[] {
  const origin = getPublicSiteOrigin(request);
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
