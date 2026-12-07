import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SUPPORTED_LOCALES, DEFAULT_LOCALE } from "@/lib/i18n/config";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const applySecurityHeaders = (res: NextResponse) => {
    res.headers.set("X-Content-Type-Options", "nosniff");
    res.headers.set("X-Frame-Options", "SAMEORIGIN");
    res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    res.headers.set("X-XSS-Protection", "1; mode=block");
    res.headers.set(
      "Permissions-Policy",
      "camera=(), microphone=(), geolocation=()",
    );
    return res;
  };

  // Skip internal assets, SEO endpoints, and static files
  if (
    pathname.startsWith("/_next") ||
    pathname === "/favicon.ico" ||
    pathname === "/icon.svg" ||
    pathname === "/opengraph-image" ||
    pathname === "/opengraph-image/" ||
    pathname === "/manifest.webmanifest" ||
    pathname === "/llms.txt" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname.startsWith("/sitemap/") ||
    /\.[a-zA-Z0-9]+$/.test(pathname)
  ) {
    return applySecurityHeaders(NextResponse.next());
  }

  const isInternalLocaleRewrite =
    request.headers.get("x-internal-locale-rewrite") === "1";

  // Redirect legacy /en or /en/... to prefix-free canonical English URLs (301)
  if (!isInternalLocaleRewrite) {
    if (pathname === "/en" || pathname === "/en/") {
      return applySecurityHeaders(
        NextResponse.redirect(new URL(`/${search}`, request.url), 301),
      );
    }
    if (pathname.startsWith("/en/")) {
      const stripped = pathname.slice(3);
      const cleanSubPath =
        stripped.endsWith("/") || /\.[a-zA-Z0-9]+$/.test(stripped)
          ? stripped
          : `${stripped}/`;
      return applySecurityHeaders(
        NextResponse.redirect(
          new URL(`${cleanSubPath}${search}`, request.url),
          301,
        ),
      );
    }
  }

  // Non-English localized routes (/nl/..., /es/..., etc.) and internal /en rewrites pass through
  const nonEnglishLocales = (SUPPORTED_LOCALES as readonly string[]).filter(
    (l) => l !== DEFAULT_LOCALE,
  );
  const hasLocalePrefix =
    isInternalLocaleRewrite ||
    nonEnglishLocales.some(
      (locale) =>
        pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
    );

  if (hasLocalePrefix) {
    return applySecurityHeaders(NextResponse.next());
  }

  // Un-prefixed default English routes rewrite internally to /en/...
  const cleanPath = pathname.replace(/^\/+|\/+$/g, "");
  const rewritePath = cleanPath ? `/en/${cleanPath}/` : "/en/";
  const rewriteUrl = new URL(`${rewritePath}${search}`, request.url);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-internal-locale-rewrite", "1");
  return applySecurityHeaders(
    NextResponse.rewrite(rewriteUrl, { request: { headers: requestHeaders } }),
  );
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
