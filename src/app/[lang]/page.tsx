import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { RoadmapSection } from "@/components/home/roadmap-section";
import { PrinciplesSection } from "@/components/home/principles-section";
import { AboutTeaser } from "@/components/home/about-teaser";
import { ContactCta } from "@/components/layout/footer";
import { createMetadata } from "@/lib/metadata";
import { generateWebApplicationSchema } from "@/lib/schema";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang: Locale = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;
  const dict = getDictionary(lang);

  return createMetadata({
    title: dict.home.metaTitle,
    description: dict.home.metaDescription,
    path: `/${lang}/`,
    locale: lang,
    keywords: dict.home.keywords,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Locale = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;
  const dict = getDictionary(lang);

  const appSchema = generateWebApplicationSchema({
    name: dict.common.siteName,
    description: dict.home.metaDescription,
    path: `/${lang}/`,
  });

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(appSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Hero locale={lang} dict={dict} />
      <RoadmapSection locale={lang} dict={dict} />
      <PrinciplesSection dict={dict} />
      <AboutTeaser locale={lang} dict={dict} />
      <ContactCta locale={lang} dict={dict} />
    </main>
  );
}
