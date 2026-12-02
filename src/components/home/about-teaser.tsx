import { ArrowRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { getLocaleDir, localizePath, type Locale } from "@/lib/i18n/config";
import type { SiteDictionary } from "@/lib/i18n/types";

export function AboutTeaser({
  locale,
  dict,
}: {
  locale: Locale;
  dict: SiteDictionary;
}) {
  const rtl = getLocaleDir(locale) === "rtl";

  return (
    <section>
      <Container className="border-b border-border py-8">
        <Eyebrow>{dict.home.aboutEyebrow}</Eyebrow>
        <div className="mt-3 flex flex-col items-start gap-5 sm:flex-row">
          <div
            aria-hidden="true"
            className="flex h-28 w-24 shrink-0 items-center justify-center rounded-xl border border-border bg-accent"
          >
            <span className="font-serif text-5xl tracking-[-.12em] text-primary">
              TG
            </span>
          </div>
          <div className="max-w-xl flex-1">
            <h2 className="text-xl sm:text-2xl">
              {dict.home.aboutHeadingLine1}
              <br />
              {dict.home.aboutHeadingLine2}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {dict.home.aboutSummary}
            </p>
          </div>
          <ButtonLink
            href={localizePath("/about/", locale)}
            variant="outline"
            size="sm"
            className="sm:ms-auto"
          >
            {dict.home.aboutCta}
            <ArrowRight
              size={13}
              className={cn(rtl && "rotate-180")}
              aria-hidden
            />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
