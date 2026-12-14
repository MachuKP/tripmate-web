import { notFound } from "next/navigation";
import { lang as readLang } from "next/root-params";
import { isLocale, type Locale } from "@/lib/locales";
import { en, type Dictionary } from "./en";
import { th } from "./th";

export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { en, th };

/**
 * The language and text for the current page, or the 404 page for an unknown language.
 * Reads only `[lang]`, so it never waits for the rest of the URL.
 */
export async function getTranslations() {
  const lang = await readLang();
  if (!lang || !isLocale(lang)) notFound();
  return { locale: lang, dictionary: dictionaries[lang] };
}
