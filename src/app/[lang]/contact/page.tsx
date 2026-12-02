import type { Metadata } from "next";
import { ArrowRight, Mail, Sparkles, MessageSquare } from "lucide-react";
import { GridBackground } from "@/components/ui/grid-background";
import { Container } from "@/components/layout/container";
import { PageIntro } from "@/components/layout/page-intro";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { CopyEmail } from "@/components/contact/copy-email";
import { ContactForm } from "@/components/contact/contact-form";
import { createMetadata, absoluteUrl } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import { cn } from "@/lib/cn";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";
import {
  DEFAULT_LOCALE,
  isLocale,
  isRTL,
  localizePath,
  type Locale,
} from "@/lib/i18n/config";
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
    title: dict.contact.metaTitle,
    description: dict.contact.metaDescription,
    path: `/${lang}/contact/`,
    locale: lang,
    keywords: dict.contact.keywords,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Locale = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;
  const dict = getDictionary(lang);
  const c = dict.contact;
  const rtl = isRTL(lang);

  const contactUrl = absoluteUrl(localizePath("/contact/", lang));
  const homeUrl = absoluteUrl(localizePath("/", lang));

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: c.metaTitle,
    description: c.metaDescription,
    url: contactUrl,
    mainEntity: {
      "@type": "Organization",
      name: SITE_NAME,
      url: homeUrl,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: CONTACT_EMAIL,
        url: contactUrl,
      },
    },
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: dict.nav.home, path: localizePath("/", lang) },
    { name: dict.nav.contact, path: localizePath("/contact/", lang) },
  ]);

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactSchema).replace(/</g, "\\u003c"),
        }}
      />
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}

      <div className="relative isolate">
        <GridBackground size="large" glow />
        <PageIntro
          eyebrow={c.eyebrow}
          breadcrumb={
            <Breadcrumbs
              locale={lang}
              items={[
                { label: dict.nav.home, href: "/" },
                { label: dict.nav.contact },
              ]}
            />
          }
          title={c.title}
          subtitle={c.subtitle}
          description={c.intro}
          note={
            <>
              {c.handNote.map((line, i) => (
                <span key={line}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </>
          }
        />
      </div>

      <Container className="pb-12">
        <section
          className="rounded-xl border border-border bg-surface/70 p-5 sm:p-7"
          aria-label={c.directTitle}
        >
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
              <Mail size={34} strokeWidth={1.5} aria-hidden />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-medium text-primary">
                {c.directTitle}
              </h2>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-1 block break-all text-xl font-semibold tracking-tight hover:text-primary sm:text-3xl"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs leading-relaxed">
            <p className="inline-flex items-center gap-2 text-foreground">
              <span
                className="size-1.5 shrink-0 rounded-full bg-primary"
                aria-hidden
              />
              {c.availability}
            </p>
            <p className="text-muted-foreground">{c.replyTime}</p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <ButtonLink href={`mailto:${CONTACT_EMAIL}`}>
              {c.writeEmail}
              <ArrowRight
                size={15}
                className={cn(rtl && "rotate-180")}
                aria-hidden
              />
            </ButtonLink>
            <CopyEmail
              email={CONTACT_EMAIL}
              label={c.copyEmail}
              copiedLabel={c.emailCopied}
              fullWidth
            />
          </div>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.45fr]">
          <div className="space-y-4">
            <article className="rounded-xl border border-border bg-surface/40 p-5 sm:p-6">
              <Sparkles className="text-primary" size={22} aria-hidden />
              <h2 className="mt-3 text-lg">{c.paths.toolsTitle}</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {c.paths.toolsDescription}
              </p>
              <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
                {c.paths.toolsBullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="rounded-xl border border-border bg-surface/40 p-5 sm:p-6">
              <MessageSquare className="text-primary" size={22} aria-hidden />
              <h2 className="mt-3 text-lg">{c.paths.partnerTitle}</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {c.paths.partnerDescription}
              </p>
              <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
                {c.paths.partnerBullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>

          <ContactForm />
        </div>
      </Container>
    </main>
  );
}
