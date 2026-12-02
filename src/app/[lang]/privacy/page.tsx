import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/layout/container";
import { PageIntro } from "@/components/layout/page-intro";
import { ContactCta } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { createMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import {
  DEFAULT_LOCALE,
  isLocale,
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
    title: dict.privacy.metaTitle,
    description: dict.privacy.metaDescription,
    path: `/${lang}/privacy/`,
    locale: lang,
    keywords: dict.privacy.keywords,
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang: Locale = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;
  const dict = getDictionary(lang);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: dict.nav.home, path: localizePath("/", lang) },
    { name: dict.nav.privacy, path: localizePath("/privacy/", lang) },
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

      <PageIntro
        grid
        eyebrow={dict.privacy.eyebrow}
        breadcrumb={
          <Breadcrumbs
            locale={lang}
            items={[
              { label: dict.nav.home, href: "/" },
              { label: dict.nav.privacy },
            ]}
          />
        }
        title={dict.privacy.title}
        description={dict.privacy.intro}
        note={
          <>
            {dict.privacy.handNote.map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </>
        }
      />

      <section>
        <Container className="border-y border-border py-8">
          <Eyebrow>{dict.privacy.summaryEyebrow}</Eyebrow>
          <div className="mt-4 overflow-hidden rounded-xl border border-border bg-surface/50">
            <dl className="divide-y divide-border">
              {dict.privacy.summaryRows.map((row) => (
                <div
                  key={row.topic}
                  className="grid gap-2 px-5 py-4 sm:grid-cols-[240px_1fr] sm:gap-6"
                >
                  <dt className="text-xs font-semibold uppercase tracking-wider text-foreground">
                    {row.topic}
                  </dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground">
                    {row.policy}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section>
        <Container className="border-b border-border py-8">
          <div className="max-w-3xl space-y-8">
            {dict.privacy.sections.map((sec) => (
              <article key={sec.heading}>
                <h2 className="text-xl">{sec.heading}</h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <ContactCta locale={lang} dict={dict} />
    </main>
  );
}
