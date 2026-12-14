export const LOCALES = ["en", "th"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** BCP 47 tags for Intl: Thai dates use the Buddhist calendar by default. */
export const INTL_LOCALE: Record<Locale, string> = { en: "en-GB", th: "th-TH" };
