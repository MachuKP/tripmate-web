import type { Dictionary } from "@/dictionaries";
import { getSearchOptions, orUndefined, searchStays } from "@/lib/api";
import type { Locale } from "@/lib/locales";
import { readCriteria, type PageSearchParams } from "@/lib/page-params";
import { ResultsView } from "./ResultsView";

interface ResultsPanelProps {
  locale: Locale;
  dictionary: Dictionary;
  searchParams: PageSearchParams;
}

/** Loads the stays for the search in the URL. */
export async function ResultsPanel({ locale, dictionary, searchParams }: ResultsPanelProps) {
  const { search, results, stay } = dictionary;
  const criteria = await readCriteria(searchParams);
  const data = await orUndefined(Promise.all([getSearchOptions(), searchStays(criteria)]));

  if (!data) {
    return (
      <p role="alert" className="rounded-2xl border border-line bg-surface p-5 text-center">
        {results.loadError}
      </p>
    );
  }
  const [options, firstPage] = data;
  return (
    <ResultsView
      locale={locale}
      text={{ search, results, stay }}
      criteria={criteria}
      options={options}
      firstPage={firstPage}
    />
  );
}
