import { connection } from "next/server";
import { getSearchOptions, orUndefined } from "@/lib/api";
import type { Locale } from "@/lib/locales";
import { SearchForm } from "./SearchForm";
import type { SearchText } from "./types";

interface SearchPanelProps {
  locale: Locale;
  text: SearchText;
}

/** Loads the search choices, then shows the form or a clear error. */
export async function SearchPanel({ locale, text }: SearchPanelProps) {
  // Load per request, so a build never depends on the API being up.
  await connection();
  const options = await orUndefined(getSearchOptions());

  if (!options) {
    return (
      <p role="alert" className="rounded-2xl border border-line bg-surface p-5 text-center">
        {text.loadError}
      </p>
    );
  }
  return <SearchForm locale={locale} text={text} options={options} />;
}
