export const locales = ["en", "ar", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeMeta: Record<
  Locale,
  {
    label: string;
    native: string;
    dir: "ltr" | "rtl";
    htmlLang: string;
    flag: string;
    short: string;
  }
> = {
  en: {
    label: "English",
    native: "English",
    dir: "ltr",
    htmlLang: "en",
    flag: "🇬🇧",
    short: "EN"
  },
  ar: {
    label: "Arabic",
    native: "العربية",
    dir: "rtl",
    htmlLang: "ar",
    flag: "🇸🇾",
    short: "AR"
  },
  fr: {
    label: "French",
    native: "Français",
    dir: "ltr",
    htmlLang: "fr",
    flag: "🇫🇷",
    short: "FR"
  }
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}
