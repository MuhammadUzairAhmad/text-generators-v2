import type { Metadata } from "next";
import { SITE_NAME } from "./site";

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
const parsedUrl = new URL(configuredUrl || "http://localhost:3000");

if (!["http:", "https:"].includes(parsedUrl.protocol)) {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL must be an absolute HTTP or HTTPS URL.",
  );
}

export const siteUrl = new URL(parsedUrl.origin);
export const isPublicSite =
  Boolean(configuredUrl) &&
  !["localhost", "127.0.0.1", "[::1]"].includes(siteUrl.hostname);

export function absoluteUrl(path = "/") {
  const normalizedPath =
    path === "/" || /\.[a-z0-9]+$/i.test(path)
      ? path
      : `${path.replace(/\/$/, "")}/`;
  return new URL(normalizedPath, siteUrl).toString();
}

const ogLocales: Record<string, string> = {
  en: "en_US",
  nl: "nl_NL",
  es: "es_ES",
  fr: "fr_FR",
  ru: "ru_RU",
  zh: "zh_CN",
  ar: "ar_SA",
};

export function createMetadata({
  title,
  description,
  path,
  locale = "en",
  keywords,
  includeRobots = true,
}: {
  title: string;
  description: string;
  path: string;
  locale?: string;
  keywords?: string[];
  includeRobots?: boolean;
}): Metadata {
  const fullTitle = title.includes(SITE_NAME)
    ? title
    : `${title} | ${SITE_NAME}`;

  const cleanPath = path
    .replace(/^\/(?:en|nl|es|fr|ru|zh|ar)(?=\/|$)/, "")
    .replace(/^\/+|\/+$/g, "");
  const subPath = cleanPath ? `/${cleanPath}/` : "/";

  const languages: Record<string, string> = {
    "x-default": absoluteUrl(subPath),
    en: absoluteUrl(subPath),
    nl: absoluteUrl(`/nl${subPath}`),
    es: absoluteUrl(`/es${subPath}`),
    fr: absoluteUrl(`/fr${subPath}`),
    ru: absoluteUrl(`/ru${subPath}`),
    zh: absoluteUrl(`/zh${subPath}`),
    ar: absoluteUrl(`/ar${subPath}`),
  };

  const canonicalPath = locale === "en" ? subPath : `/${locale}${subPath}`;

  return {
    metadataBase: siteUrl,
    title: { absolute: fullTitle },
    description,
    keywords,
    verification: {
      google: "AVkAHrI6lE_o9s36VIa4o03zYXB-gCbKLQIemRt7ZjA",
    },
    authors: [{ name: SITE_NAME, url: absoluteUrl("/") }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    alternates: {
      canonical: absoluteUrl(canonicalPath),
      languages,
    },
    openGraph: {
      type: "website",
      locale: ogLocales[locale] || "en_US",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: absoluteUrl(canonicalPath),
      images: [
        {
          url: absoluteUrl("/opengraph-image/"),
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — Free Online Text & Typography Tools`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [absoluteUrl("/opengraph-image/")],
    },
    ...(includeRobots
      ? { robots: { index: isPublicSite, follow: isPublicSite } }
      : {}),
  };
}
