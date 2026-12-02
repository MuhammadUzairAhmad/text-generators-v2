import { GridBackground } from "@/components/ui/grid-background";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import type { SiteDictionary } from "@/lib/i18n/types";

export function PrinciplesSection({ dict }: { dict: SiteDictionary }) {
  return (
    <section className="relative isolate">
      <GridBackground size="medium" />
      <Container className="border-b border-border py-8">
        <SectionHeading
          eyebrow={dict.home.principlesEyebrow}
          title={dict.home.principlesTitle}
          description={dict.home.principlesDescription}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dict.home.principles.map((step, i) => (
            <article key={step.title} className="flex gap-3">
              <span className="font-serif text-4xl leading-none text-primary">
                0{i + 1}
              </span>
              <div className="pt-1">
                <h3 className="text-sm">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
