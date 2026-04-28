import en from "@/i18n/en.json";
import ar from "@/i18n/ar.json";
import fr from "@/i18n/fr.json";
import type { Locale } from "@/lib/i18n";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {
  en,
  ar: ar as unknown as Dictionary,
  fr: fr as unknown as Dictionary
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
