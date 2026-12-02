export const SUPPORTED_LOCALES = [
  "en",
  "nl",
  "es",
  "zh",
  "fr",
  "ru",
  "ar",
] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const RTL_LOCALES = ["ar"] as const;

export interface LocaleMetadata {
  code: Locale;
  name: string;
  nativeName: string;
  dir: "ltr" | "rtl";
  flag: string;
  htmlLang: string;
}

export const LOCALES_METADATA: Record<Locale, LocaleMetadata> = {
  en: {
    code: "en",
    name: "English",
    nativeName: "English",
    dir: "ltr",
    flag: "🇬🇧",
    htmlLang: "en",
  },
  nl: {
    code: "nl",
    name: "Dutch",
    nativeName: "Nederlands",
    dir: "ltr",
    flag: "🇳🇱",
    htmlLang: "nl",
  },
  es: {
    code: "es",
    name: "Spanish",
    nativeName: "Español",
    dir: "ltr",
    flag: "🇪🇸",
    htmlLang: "es",
  },
  fr: {
    code: "fr",
    name: "French",
    nativeName: "Français",
    dir: "ltr",
    flag: "🇫🇷",
    htmlLang: "fr",
  },
  ru: {
    code: "ru",
    name: "Russian",
    nativeName: "Русский",
    dir: "ltr",
    flag: "🇷🇺",
    htmlLang: "ru",
  },
  zh: {
    code: "zh",
    name: "Chinese",
    nativeName: "中文",
    dir: "ltr",
    flag: "🇨🇳",
    htmlLang: "zh-CN",
  },
  ar: {
    code: "ar",
    name: "Arabic",
    nativeName: "العربية",
    dir: "rtl",
    flag: "🇸🇦",
    htmlLang: "ar",
  },
};

export function isLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function isRTL(locale: string): boolean {
  return (RTL_LOCALES as readonly string[]).includes(locale);
}

export function getLocaleDir(locale: string): "ltr" | "rtl" {
  return isRTL(locale) ? "rtl" : "ltr";
}

export function stripLocaleFromPath(pathname: string): {
  locale: Locale;
  pathWithoutLocale: string;
} {
  const segments = pathname.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  const first = segments[0];

  if (first && isLocale(first)) {
    const remaining = segments.slice(1).join("/");
    return {
      locale: first,
      pathWithoutLocale: remaining ? `/${remaining}/` : "/",
    };
  }

  return {
    locale: DEFAULT_LOCALE,
    pathWithoutLocale: segments.length === 0 ? "/" : `/${segments.join("/")}/`,
  };
}

export function localizePath(path: string, targetLocale: Locale): string {
  const [rawPath, hashPart] = path.split("#");
  const { pathWithoutLocale } = stripLocaleFromPath(rawPath || "/");
  const cleanPath =
    pathWithoutLocale === "/" ? "" : pathWithoutLocale.replace(/^\/|\/$/g, "");
  const base =
    targetLocale === DEFAULT_LOCALE
      ? cleanPath
        ? `/${cleanPath}/`
        : "/"
      : cleanPath
        ? `/${targetLocale}/${cleanPath}/`
        : `/${targetLocale}/`;
  return hashPart ? `${base}#${hashPart}` : base;
}
