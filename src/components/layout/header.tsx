"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Container } from "./container";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useI18n } from "@/components/i18n/i18n-provider";
import { localizePath, stripLocaleFromPath } from "@/lib/i18n/config";

export function Header() {
  const pathname = usePathname();
  const { locale, dict } = useI18n();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  const { pathWithoutLocale } = stripLocaleFromPath(pathname || "/");

  const links = [
    {
      href: "/#roadmap",
      matchPath: "/__roadmap__",
      label: dict.nav.roadmap,
      description: dict.home.roadmapTitle,
    },
    {
      href: "/about/",
      matchPath: "/about/",
      label: dict.nav.about,
      description: dict.about.eyebrow,
    },
    {
      href: "/privacy/",
      matchPath: "/privacy/",
      label: dict.nav.privacy,
      description: dict.privacy.summaryEyebrow,
    },
    {
      href: "/contact/",
      matchPath: "/contact/",
      label: dict.nav.contact,
      description: dict.contact.subtitle,
    },
  ];

  function close() {
    setOpen(false);
  }

  return (
    <header
      className="relative z-20 border-b border-border bg-background"
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          close();
          trigger.current?.focus();
        }
      }}
    >
      {open && (
        <button
          type="button"
          tabIndex={-1}
          aria-label={dict.nav.closeMenu}
          onClick={close}
          className="fixed inset-x-0 bottom-0 top-[76px] z-10 bg-black/30 md:hidden"
        />
      )}

      <Container className="relative z-20 flex h-[76px] items-center justify-between gap-4 bg-background">
        <Link
          href={localizePath("/", locale)}
          aria-label={`${dict.common.siteName} — ${dict.nav.home}`}
          className="text-xl font-extrabold tracking-[-.05em] sm:text-2xl"
          onClick={close}
        >
          TEXTGENERATORS<span className="text-primary">.online</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {links.map((link) => {
            const isActive = pathWithoutLocale === link.matchPath;
            return (
              <Link
                key={link.href}
                href={localizePath(link.href, locale)}
                aria-current={isActive ? "page" : undefined}
                className="text-xs font-medium text-foreground transition-colors hover:text-primary aria-[current=page]:text-primary"
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden md:block">
            <LanguageSwitcher placement="header" />
          </div>
          <button
            ref={trigger}
            type="button"
            className="flex size-11 items-center justify-center rounded-lg border border-border transition-colors duration-200 hover:bg-surface aria-expanded:border-primary/40 aria-expanded:bg-accent aria-expanded:text-primary md:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </Container>

      {open && (
        <div className="absolute inset-x-0 top-full z-20 px-3 pt-2 md:hidden">
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mx-auto max-h-[calc(100dvh-100px)] max-w-xl overflow-y-auto overscroll-contain rounded-2xl border border-border bg-background p-3 shadow-xl motion-safe:animate-[navigation-in_180ms_ease-out]"
          >
            <p className="px-3 pb-2 pt-1 text-[10px] uppercase tracking-[.18em] text-muted-foreground">
              {dict.nav.explore}
            </p>
            <div className="space-y-1">
              {links.map((link) => {
                const active = pathWithoutLocale === link.matchPath;
                return (
                  <Link
                    key={link.href}
                    href={localizePath(link.href, locale)}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className="flex min-h-14 items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-surface aria-[current=page]:bg-accent aria-[current=page]:text-primary"
                  >
                    <span>
                      <span className="block text-base font-medium">
                        {link.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {link.description}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-primary"
                      aria-hidden
                    />
                  </Link>
                );
              })}
            </div>
            <div className="mt-3 border-t border-border pt-3">
              <LanguageSwitcher placement="drawer" onSelectLocale={close} />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
