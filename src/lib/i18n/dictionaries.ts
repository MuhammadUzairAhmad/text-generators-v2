import type { Locale } from "./config";
import { DEFAULT_LOCALE, isLocale } from "./config";
import type { SiteDictionary } from "./types";

import en from "@/content/locales/en.json";
import nl from "@/content/locales/nl.json";
import es from "@/content/locales/es.json";
import fr from "@/content/locales/fr.json";
import ru from "@/content/locales/ru.json";
import zh from "@/content/locales/zh.json";
import ar from "@/content/locales/ar.json";

const dictionaries: Record<Locale, SiteDictionary> = {
  en: en as SiteDictionary,
  nl: nl as SiteDictionary,
  es: es as SiteDictionary,
  fr: fr as SiteDictionary,
  ru: ru as SiteDictionary,
  zh: zh as SiteDictionary,
  ar: ar as SiteDictionary,
};

export function getDictionary(locale: string): SiteDictionary {
  const safeLocale: Locale = isLocale(locale) ? locale : DEFAULT_LOCALE;
  return dictionaries[safeLocale] ?? dictionaries.en;
}
