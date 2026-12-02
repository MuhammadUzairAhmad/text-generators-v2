import Link from "next/link";
import { ArrowRight, ShieldCheck, Globe } from "lucide-react";
import { GridBackground } from "@/components/ui/grid-background";
import { Container, Eyebrow } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { getLocaleDir, localizePath, type Locale } from "@/lib/i18n/config";
import type { SiteDictionary } from "@/lib/i18n/types";

export function Hero({
  locale,
  dict,
}: {
  locale: Locale;
  dict: SiteDictionary;
}) {
  const rtl = getLocaleDir(locale) === "rtl";

  return (
    <section className="relative isolate">
      <GridBackground size="small" />
      <Container className="grid items-center gap-6 border-b border-border py-10 md:grid-cols-[1.06fr_1fr] md:gap-4 md:py-12 lg:py-14">
        <div className="relative z-10">
          <Eyebrow className="max-w-sm leading-relaxed text-foreground">
            {dict.common.siteName}
            <br />
            <span className="tracking-[.08em] text-muted-foreground">
              {dict.home.eyebrow}
            </span>
          </Eyebrow>
          <h1 className="mt-4">
            {dict.home.headlineTop}
            <br />
            <span className="font-serif text-[.83em] font-normal italic tracking-[-.05em] text-primary">
              {dict.home.headlineAccent}
            </span>
          </h1>
          <p className="mt-5 max-w-[440px] text-base leading-[1.5] text-muted-foreground">
            {dict.home.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={localizePath("/#tools", locale)}>
              {dict.home.primaryCta}
              <ArrowRight
                size={15}
                className={cn(rtl && "rotate-180")}
                aria-hidden
              />
            </ButtonLink>
            <ButtonLink
              href={localizePath("/contact/", locale)}
              variant="outline"
            >
              {dict.home.secondaryCta}
            </ButtonLink>
          </div>
          <Link
            href={localizePath("/privacy/", locale)}
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline underline-offset-4"
          >
            <ShieldCheck size={16} aria-hidden />
            {dict.common.privacyBadge}
          </Link>
          <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
            <Globe size={15} className="text-primary" aria-hidden />
            EN · NL · ES · FR · RU · ZH · AR
          </p>
        </div>

        {/* Portfolio-matched floating studio device showcase */}
        <div className="relative isolate hidden aspect-[1.04] overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_60%_50%,#f0e5cd85,transparent_75%)] md:block">
          <div className="absolute end-7 top-6 z-10 flex items-center gap-4">
            <ArrowRight
              size={16}
              className={cn("text-primary", rtl && "rotate-180")}
              aria-hidden
            />
            <div>
              <Eyebrow className="text-[8px]">
                {dict.home.heroHighlightLabel}
              </Eyebrow>
              <p className="text-lg font-semibold leading-tight">
                {dict.home.heroHighlightTitle}
              </p>
            </div>
          </div>

          {/* Desktop browser frame */}
          <div className="absolute bottom-[10%] start-[6%] w-[82%] overflow-hidden rounded-2xl border border-[#d9d9cf] bg-background shadow-[0_20px_45px_rgba(17,21,34,0.12)]">
            <div className="flex items-center gap-1.5 border-b border-border bg-surface px-3.5 py-2.5">
              <span className="size-2.5 rounded-full bg-[#d6d6cb]" />
              <span className="size-2.5 rounded-full bg-[#d6d6cb]" />
              <span className="size-2.5 rounded-full bg-[#d6d6cb]" />
              <span className="ms-2 font-mono text-[10px] text-muted-foreground">
                textgenerators.online
              </span>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between gap-2">
                <Eyebrow className="text-[9px] text-primary">
                  {dict.home.heroPreviewEyebrow}
                </Eyebrow>
                <span className="rounded bg-accent px-2 py-0.5 text-[10px] font-medium text-accent-foreground">
                  {dict.common.comingSoon}
                </span>
              </div>
              <p className="mt-2 text-base font-semibold text-foreground">
                {dict.home.heroPreviewTitle}
              </p>
              <div className="mt-3.5 space-y-2">
                {dict.home.heroPreviewSamples.map((sample) => (
                  <div
                    key={sample.label}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface/65 px-3 py-2"
                  >
                    <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                      {sample.label}
                    </span>
                    <span className="truncate text-xs font-medium text-foreground" dir="auto">
                      {sample.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Overlapping compact mobile preview card */}
          <div className="absolute bottom-[5%] end-[4%] w-[39%] overflow-hidden rounded-2xl border border-[#d2d2c6] bg-primary p-4 text-primary-foreground shadow-[0_18px_36px_rgba(17,21,34,0.2)]">
            <p className="font-mono text-[8px] uppercase tracking-[.16em] text-primary-foreground/75">
              {dict.common.comingSoon}
            </p>
            <p className="mt-1.5 font-serif text-base italic leading-snug">
              {dict.common.sevenLanguagesBadge}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-primary-foreground/80">
              EN · NL · ES · FR · RU · ZH · AR
            </p>
            <div className="mt-3 rounded-lg bg-white/12 px-2.5 py-2 text-[11px] font-medium">
              𝔗𝔢𝔵𝔱 𝔖𝔱𝔶𝔩𝔢𝔰
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
