import Link from "next/link";
import { ArrowRight, Mail, ShieldCheck } from "lucide-react";
import { GridBackground } from "@/components/ui/grid-background";
import { Container, Eyebrow } from "./container";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";
import { getLocaleDir, localizePath, type Locale } from "@/lib/i18n/config";
import type { SiteDictionary } from "@/lib/i18n/types";

export function ContactCta({
  locale,
  dict,
}: {
  locale: Locale;
  dict: SiteDictionary;
}) {
  const rtl = getLocaleDir(locale) === "rtl";

  return (
    <section className="relative isolate">
      <GridBackground size="large" glow markers />
      <Container className="flex flex-col justify-between gap-5 py-12 sm:flex-row sm:items-center">
        <div>
          <Eyebrow>{dict.footer.ctaEyebrow}</Eyebrow>
          <h2 className="mt-1.5 max-w-xl">{dict.footer.ctaHeading}</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            {dict.footer.ctaDescription}
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 sm:items-end">
          <ButtonLink href={localizePath("/contact/", locale)}>
            {dict.footer.ctaButton}
            <ArrowRight
              size={15}
              className={cn(rtl && "rotate-180")}
              aria-hidden
            />
          </ButtonLink>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            <Mail size={14} aria-hidden />
            {CONTACT_EMAIL}
          </a>
        </div>
      </Container>
    </section>
  );
}

export function Footer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: SiteDictionary;
}) {
  const navLinks = [
    { href: "/", label: dict.nav.home },
    { href: "/about/", label: dict.nav.about },
    { href: "/privacy/", label: dict.nav.privacy },
    { href: "/contact/", label: dict.nav.contact },
  ];

  return (
    <footer className="border-t border-border bg-background">
      <Container className="py-9">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link
              href={localizePath("/", locale)}
              className="text-xl font-extrabold tracking-tighter"
            >
              TEXTGENERATORS<span className="text-primary">.online</span>
            </Link>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-muted-foreground">
              {dict.footer.description}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck size={14} className="shrink-0 text-primary" aria-hidden />
              <span>{dict.footer.browserNote}</span>
            </p>
          </div>

          <div>
            <Eyebrow>{dict.footer.navigationTitle}</Eyebrow>
            <ul className="mt-3 space-y-2 text-xs">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localizePath(item.href, locale)}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Eyebrow>{dict.footer.rolloutTitle}</Eyebrow>
            <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
              {dict.footer.rolloutItems.map((phase) => (
                <li key={phase}>{phase}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 text-[11px] text-muted-foreground">
          <p>
            © 2026 {SITE_NAME}. {dict.footer.rights}
          </p>
          <p>{dict.common.brandTagline}</p>
        </div>
      </Container>
    </footer>
  );
}
