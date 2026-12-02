"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Globe, ChevronDown, Check } from "lucide-react";
import {
  SUPPORTED_LOCALES,
  LOCALES_METADATA,
  stripLocaleFromPath,
  localizePath,
  type Locale,
} from "@/lib/i18n/config";
import { cn } from "@/lib/cn";
import { useI18n } from "./i18n-provider";

export function LanguageSwitcher({
  placement = "header",
  onSelectLocale,
}: {
  placement?: "header" | "drawer";
  onSelectLocale?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { locale: currentLocale, dict } = useI18n();

  const activeMeta = LOCALES_METADATA[currentLocale] ?? LOCALES_METADATA.en;

  useEffect(() => {
    if (!open || placement === "drawer") return;
    const handleOutside = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, placement]);

  function handleSelect(targetLocale: Locale) {
    setOpen(false);
    onSelectLocale?.();
    if (targetLocale === currentLocale) return;
    const { pathWithoutLocale } = stripLocaleFromPath(pathname || "/");
    router.push(localizePath(pathWithoutLocale, targetLocale));
  }

  const isDrawer = placement === "drawer";

  return (
    <div
      ref={containerRef}
      className={cn(isDrawer ? "w-full" : "relative inline-block")}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={dict.common.selectLanguage}
        className={cn(
          "inline-flex items-center justify-between gap-2 rounded-md border border-border bg-background text-xs font-medium text-foreground transition-colors hover:bg-surface",
          isDrawer ? "min-h-11 w-full px-3.5" : "min-h-10 px-3",
        )}
      >
        <span className="inline-flex items-center gap-2">
          <Globe size={14} className="text-primary" aria-hidden />
          <span>{activeMeta.flag}</span>
          <span className="uppercase tracking-wider">{activeMeta.code}</span>
        </span>
        <ChevronDown
          size={13}
          className={cn(
            "text-muted-foreground transition-transform duration-200",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={dict.common.selectLanguage}
          className={cn(
            "rounded-xl border border-border bg-background p-1.5 shadow-xl",
            isDrawer
              ? "mt-2 w-full"
              : "absolute end-0 top-full z-50 mt-2 min-w-52",
          )}
        >
          <p className="mb-1 border-b border-border px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            {dict.common.chooseLanguageTitle}
          </p>
          <div className="space-y-0.5">
            {SUPPORTED_LOCALES.map((code) => {
              const meta = LOCALES_METADATA[code];
              const selected = code === currentLocale;
              return (
                <button
                  key={code}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  dir={meta.dir}
                  onClick={() => handleSelect(code)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-start text-xs transition-colors",
                    selected
                      ? "bg-accent font-medium text-primary"
                      : "text-foreground hover:bg-surface",
                  )}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <span className="text-sm leading-none">{meta.flag}</span>
                    <span>
                      <span className="block font-medium">{meta.nativeName}</span>
                      <span className="block text-[10px] text-muted-foreground">
                        {meta.name}
                      </span>
                    </span>
                  </span>
                  {selected && (
                    <Check size={14} className="shrink-0 text-primary" aria-hidden />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
