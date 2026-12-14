"use client";

import type { SearchOptions } from "@/lib/api";
import type { Locale } from "@/lib/locales";
import { toSearchParams, type SearchCriteria } from "@/lib/search-criteria";
import type { StayPage } from "@/lib/stays";
import { EmptyResults } from "./EmptyResults";
import { FilterBar } from "./filters/FilterBar";
import { ResultsHeader } from "./ResultsHeader";
import { StayList } from "./StayList";
import type { ResultsPageText } from "./types";
import { useCriteria } from "./useCriteria";

interface ResultsViewProps {
  locale: Locale;
  text: ResultsPageText;
  criteria: SearchCriteria;
  options: SearchOptions;
  firstPage: StayPage;
}

export function ResultsView({ locale, text, criteria: current, options, firstPage }: ResultsViewProps) {
  const { criteria, update, isPending } = useCriteria(current);
  return (
    <>
      <ResultsHeader locale={locale} text={text} criteria={criteria} options={options} total={firstPage.total} />
      <FilterBar locale={locale} text={text} criteria={criteria} onChange={update} />
      <div aria-busy={isPending} className="transition-opacity aria-busy:opacity-50">
        {firstPage.total === 0 ? (
          <EmptyResults text={text.results.empty} criteria={criteria} onChange={update} />
        ) : (
          <StayList
            // Start fresh for each search, so pages loaded for an earlier one are dropped.
            key={toSearchParams(current).toString()}
            locale={locale}
            text={text}
            criteria={current}
            areas={options.areas}
            firstPage={firstPage}
          />
        )}
      </div>
    </>
  );
}
