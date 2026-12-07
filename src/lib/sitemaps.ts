import { SUPPORTED_LOCALES, isLocale, type Locale } from "@/lib/i18n/config";
import { absoluteUrl, isPublicSite, siteUrl } from "@/lib/metadata";

const SITEMAP_CACHE_CONTROL =
  "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400";
const STATIC_LAST_MODIFIED = "2026-12-07T00:00:00.000Z";
const ROOT_SITEMAP_FILENAME = "main.xml";

interface SitemapIndexEntry {
  url: string;
  lastModified?: string;
}

interface SitemapAlternate {
  hreflang: string;
  href: string;
}

interface SitemapUrlEntry {
  url: string;
  lastModified?: string;
  changeFrequency?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: number;
  alternates?: SitemapAlternate[];
}

// Phase 1: Index only live core pages (tools are added here as each phase launches).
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

function buildLocalizedPageUrl(
  cleanPath: string,
  locale: Locale,
  origin: string,
): string {
  if (locale === "en") {
    return buildPublicSitemapUrl(cleanPath ? `/${cleanPath}/` : "/", origin);
  }
  return buildPublicSitemapUrl(
    cleanPath ? `/${locale}/${cleanPath}/` : `/${locale}/`,
    origin,
  );
}

export function getLocaleSitemapFilename(locale: Locale): string {
  return locale === "en" ? ROOT_SITEMAP_FILENAME : `${locale}.xml`;
}

/** Maps `/sitemap/main.xml` -> `"en"` and `/sitemap/<lang>.xml` -> non-English locale. */
export function parseSitemapLocale(filename: string): Locale | null {
  const normalized = filename.toLowerCase();
  if (normalized === ROOT_SITEMAP_FILENAME || normalized === "main") {
    return "en";
  }
  const match = /^([a-z]{2})(?:\.xml)?$/.exec(normalized);
  if (!match) return null;
  const candidate = match[1];
  if (!isLocale(candidate) || candidate === "en") return null;
  return candidate;
}

export function getSitemapIndexEntries(request?: Request): SitemapIndexEntry[] {
  const origin = getPublicSiteOrigin(request);
  if (!origin) return [];

  return SUPPORTED_LOCALES.map((locale) => ({
    url: buildPublicSitemapUrl(
      `/sitemap/${getLocaleSitemapFilename(locale)}`,
      origin,
    ),
    lastModified: STATIC_LAST_MODIFIED,
  }));
}

export function buildLocaleSitemapEntries(
  locale: Locale,
  request?: Request,
): SitemapUrlEntry[] {
  const origin = getPublicSiteOrigin(request);
  if (!origin) return [];

  return CORE_STATIC_PATHS.map((path) => {
    const clean = path === "/" ? "" : path.replace(/^\/+|\/+$/g, "");
    const pageUrl = buildLocalizedPageUrl(clean, locale, origin);

    const alternates: SitemapAlternate[] = [
      {
        hreflang: "x-default",
        href: buildLocalizedPageUrl(clean, "en", origin),
      },
      ...SUPPORTED_LOCALES.map((altLocale) => ({
        hreflang: altLocale,
        href: buildLocalizedPageUrl(clean, altLocale, origin),
      })),
    ];

    return {
      url: pageUrl,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: Number(
        ((path === "/" ? 1.0 : 0.8) * (locale === "en" ? 1.0 : 0.9)).toFixed(2),
      ),
      alternates,
    };
  });
}

export function renderSitemapIndexXml(entries: SitemapIndexEntry[]): string {
  const rows = entries
    .map((entry) => {
      const lines = [`    <loc>${escapeXml(entry.url)}</loc>`];
      if (entry.lastModified) {
        lines.push(`    <lastmod>${escapeXml(entry.lastModified)}</lastmod>`);
      }
      return `  <sitemap>\n${lines.join("\n")}\n  </sitemap>`;
    })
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
      if (entry.alternates?.length) {
        for (const alt of entry.alternates) {
          lines.push(
            `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`,
          );
        }
      }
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
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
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
