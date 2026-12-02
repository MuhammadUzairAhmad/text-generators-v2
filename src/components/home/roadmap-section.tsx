import {
  Type,
  Sparkles,
  SquareCode,
  Bold,
  Italic,
  ALargeSmall,
  PenLine,
  Zap,
  Flame,
  PenTool,
  Hash,
  ArrowRight,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { UPCOMING_TOOLS } from "@/content/roadmap";
import { cn } from "@/lib/cn";
import { getLocaleDir, type Locale } from "@/lib/i18n/config";
import type { SiteDictionary } from "@/lib/i18n/types";

const toolIcons: Record<string, typeof Type> = {
  textStyles: Type,
  fancyText: Sparkles,
  bracket: SquareCode,
  bold: Bold,
  italic: Italic,
  smallCaps: ALargeSmall,
  cursive: PenLine,
  glitch: Zap,
  cursed: Flame,
  signature: PenTool,
  hashtag: Hash,
};

export function RoadmapSection({
  locale,
  dict,
}: {
  locale: Locale;
  dict: SiteDictionary;
}) {
  const rtl = getLocaleDir(locale) === "rtl";

  return (
    <section id="tools" className="scroll-mt-6">
      <Container className="border-b border-border py-8">
        <SectionHeading
          eyebrow={dict.home.toolsEyebrow}
          title={dict.home.toolsTitle}
          description={dict.home.toolsDescription}
          isRtl={rtl}
        />

        <p className="mb-6 rounded-xl border border-border bg-surface/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
          {dict.home.toolsNotice}
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {UPCOMING_TOOLS.map((tool) => {
            const copy = dict.home.tools[tool.id];
            if (!copy) return null;
            const Icon = toolIcons[tool.id] ?? Type;

            return (
              <article
                key={tool.id}
                className="flex flex-col rounded-xl border border-border bg-background/40 p-5 transition-colors hover:border-primary/45 sm:p-6"
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <Icon
                    size={28}
                    strokeWidth={1.5}
                    className="text-foreground"
                    aria-hidden
                  />
                  <StatusBadge>{dict.common.comingSoon}</StatusBadge>
                </div>

                <h3 className="text-lg">{copy.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {copy.description}
                </p>

                <div
                  className="mt-4 rounded-lg bg-surface px-3 py-2 text-sm font-medium text-foreground"
                  dir="auto"
                >
                  {tool.sampleOutput}
                </div>

                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  <Badge>{dict.home.categories[tool.categoryKey]}</Badge>
                  <Badge>{dict.common.sevenLanguagesBadge}</Badge>
                </div>

                <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-primary">
                  {dict.common.comingSoon}
                  <ArrowRight
                    size={13}
                    className={cn(rtl && "rotate-180")}
                    aria-hidden
                  />
                </span>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
