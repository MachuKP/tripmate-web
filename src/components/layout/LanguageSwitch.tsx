"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/locales";

const LANGUAGE_NAMES: Record<Locale, string> = { en: "EN", th: "ไทย" };

interface LanguageSwitchProps {
  locale: Locale;
  label: string;
}

/** Switches language while staying on the same page with the same search. */
export function LanguageSwitch({ locale, label }: LanguageSwitchProps) {
  const path = usePathname().split("/").slice(2).join("/");
  const query = useSearchParams().toString();

  return (
    <nav aria-label={label} className="flex gap-1">
      {LOCALES.map((option) => (
        <Link
          key={option}
          href={`/${option}${path && `/${path}`}${query && `?${query}`}`}
          lang={option}
          hrefLang={option}
          aria-current={option === locale ? "true" : undefined}
          className="rounded px-2 py-1 text-muted hover:text-ink aria-[current=true]:font-semibold aria-[current=true]:text-ink"
        >
          {LANGUAGE_NAMES[option]}
        </Link>
      ))}
    </nav>
  );
}
