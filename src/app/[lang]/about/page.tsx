import type { Metadata } from "next";
import { Type, Sparkles, PenTool, Globe, ArrowRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/layout/container";
import { PageIntro } from "@/components/layout/page-intro";
import { SectionHeading } from "@/components/layout/section-heading";
import { ContactCta } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { createMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import { cn } from "@/lib/cn";
import {
  DEFAULT_LOCALE,
  isLocale,
  isRTL,
  localizePath,
  type Locale,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

const capabilityIcons = [Type, Sparkles, PenTool, Globe];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang: Locale = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;
  const dict = getDictionary(lang);

  return createMetadata({
    title: dict.about.metaTitle,
    description: dict.about.metaDescription,
    path: `/${lang}/about/`,
    locale: lang,
    keywords: dict.about.keywords,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Locale = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;
  const dict = getDictionary(lang);
  const rtl = isRTL(lang);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: dict.nav.home, path: localizePath("/", lang) },
    { name: dict.nav.about, path: localizePath("/about/", lang) },
  ]);

  return (
    <main id="main-content">
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}

      <div className="relative">
        <PageIntro
          grid
          eyebrow={dict.about.eyebrow}
          breadcrumb={
            <Breadcrumbs
              locale={lang}
              items={[
                { label: dict.nav.home, href: "/" },
                { label: dict.nav.about },
              ]}
            />
          }
          title={
            <>
              {dict.about.titleTop}
              <br />
              <span className="text-primary">{dict.about.titleAccent}</span>
            </>
          }
          description={[dict.about.intro1, dict.about.intro2]}
          note={
            <>
              {dict.about.handNote.map((line, i) => (
                <span key={line}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </>
          }
        />

        <Container className="pointer-events-none relative hidden h-0 lg:block">
          <div
            aria-hidden="true"
            className="absolute bottom-3 end-5 flex size-32 rotate-6 items-center justify-center rounded-sm bg-[#f3eedf]"
          >
            <span className="-rotate-6 font-serif text-7xl tracking-[-.12em] text-primary">
              TG
            </span>
          </div>
        </Container>
      </div>

      <section>
        <Container className="border-y border-border py-8">
          <Eyebrow>{dict.about.capabilitiesEyebrow}</Eyebrow>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {dict.about.capabilities.map((item, i) => {
              const Icon = capabilityIcons[i % capabilityIcons.length];
              return (
                <article
                  key={item.title}
                  className="rounded-lg border border-border p-5"
                >
                  <Icon
                    size={28}
                    strokeWidth={1.4}
                    className="mb-4 text-primary"
                    aria-hidden
                  />
                  <h2 className="text-lg">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section>
        <Container className="border-b border-border py-8">
          <SectionHeading
            eyebrow={dict.about.approachEyebrow}
            title={dict.about.approachSub}
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {dict.about.approach.map((item, i) => (
              <article key={item.title} className="rounded-lg bg-surface p-5">
                <span className="font-serif text-4xl text-[#a65f29]">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-base">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-6">
            <div className="max-w-xl">
              <Eyebrow>{dict.about.standardsEyebrow}</Eyebrow>
              <h2 className="mt-2 text-xl">{dict.about.standardsTitle}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {dict.about.standardsBody}
              </p>
            </div>
            <ButtonLink
              href={localizePath("/privacy/", lang)}
              size="sm"
              variant="outline"
            >
              {dict.about.standardsCta}
              <ArrowRight
                size={13}
                className={cn(rtl && "rotate-180")}
                aria-hidden
              />
            </ButtonLink>
          </div>
        </Container>
      </section>

      <ContactCta locale={lang} dict={dict} />
    </main>
  );
}
