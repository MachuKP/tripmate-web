import { INTL_LOCALE, type Locale } from "./locales.ts";

/** Fills `{name}` placeholders in a dictionary string. */
export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(INTL_LOCALE[locale]).format(value);
}

export interface PluralText {
  one: string;
  other: string;
}

/** Picks "1 night" or "3 nights", filling in `{count}`. */
export function formatCount(count: number, text: PluralText, locale: Locale): string {
  return fill(count === 1 ? text.one : text.other, { count: formatNumber(count, locale) });
}
