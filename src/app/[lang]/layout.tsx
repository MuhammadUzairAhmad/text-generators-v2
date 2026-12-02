import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { I18nProvider } from "@/components/i18n/i18n-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { createMetadata } from "@/lib/metadata";
import { generateWebSiteSchema } from "@/lib/schema";
import {
  SUPPORTED_LOCALES,
  LOCALES_METADATA,
  isLocale,
  getLocaleDir,
  type Locale,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import "../globals.css";

const body = localFont({
  src: "../../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--font-body",
  display: "swap",
  weight: "100 1000",
});

const handwriting = localFont({
  src: "../../../node_modules/@fontsource/caveat/files/caveat-latin-400-normal.woff2",
  variable: "--font-handwriting",
  display: "swap",
  weight: "400",
});

const editorial = localFont({
  src: [
    {
      path: "../../../node_modules/@fontsource/libre-baskerville/files/libre-baskerville-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../node_modules/@fontsource/libre-baskerville/files/libre-baskerville-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-editorial",
  display: "swap",
});

export async function generateStaticParams() {
  return SUPPORTED_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang: Locale = isLocale(rawLang) ? rawLang : "en";
  const dict = getDictionary(lang);

  return createMetadata({
    title: dict.home.metaTitle,
    description: dict.home.metaDescription,
    path: `/${lang}/`,
    locale: lang,
    keywords: dict.home.keywords,
    includeRobots: false,
  });
}

export default async function LocalizedRootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang: rawLang } = await params;
  if (!isLocale(rawLang)) {
    notFound();
  }

  const lang: Locale = rawLang;
  const meta = LOCALES_METADATA[lang];
  const dir = getLocaleDir(lang);
  const dict = getDictionary(lang);

  return (
    <html
      lang={meta.htmlLang}
      dir={dir}
      className={`${body.variable} ${editorial.variable} ${handwriting.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <I18nProvider locale={lang} dict={dict}>
          <a
            href="#main-content"
            className="sr-only fixed start-4 top-4 z-50 rounded-md bg-primary p-3 text-sm text-primary-foreground focus:not-sr-only"
          >
            {dict.common.skipToContent}
          </a>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(
                generateWebSiteSchema(dict.home.metaDescription),
              ).replace(/</g, "\\u003c"),
            }}
          />
          <Header />
          {children}
          <Footer locale={lang} dict={dict} />
        </I18nProvider>
      </body>
    </html>
  );
}
