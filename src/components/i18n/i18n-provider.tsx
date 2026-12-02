"use client";

import { createContext, useContext } from "react";
import { getLocaleDir, type Locale } from "@/lib/i18n/config";
import type { SiteDictionary } from "@/lib/i18n/types";

interface I18nContextValue {
  locale: Locale;
  dict: SiteDictionary;
  isRtl: boolean;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: SiteDictionary;
  children: React.ReactNode;
}) {
  const isRtl = getLocaleDir(locale) === "rtl";
  return (
    <I18nContext.Provider value={{ locale, dict, isRtl }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return ctx;
}
