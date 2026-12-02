"use client";

import { ArrowRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/layout/container";
import { GridBackground } from "@/components/ui/grid-background";
import { ButtonLink } from "@/components/ui/button";
import { useI18n } from "@/components/i18n/i18n-provider";
import { cn } from "@/lib/cn";
import { localizePath } from "@/lib/i18n/config";

export default function LocalizedNotFound() {
  const { locale, dict, isRtl } = useI18n();

  return (
    <main id="main-content" className="relative isolate">
      <GridBackground size="medium" glow />
      <Container className="py-16 sm:py-24">
        <Eyebrow className="text-primary">404 · {dict.common.notFoundTitle}</Eyebrow>
        <h1 className="mt-3 max-w-2xl text-4xl sm:text-5xl">
          {dict.common.notFoundHeading}
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
          {dict.common.notFoundDescription}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href={localizePath("/", locale)}>
            {dict.common.backToHome}
            <ArrowRight
              size={15}
              className={cn(isRtl && "rotate-180")}
              aria-hidden
            />
          </ButtonLink>
          <ButtonLink href={localizePath("/contact/", locale)} variant="outline">
            {dict.nav.contact}
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}
