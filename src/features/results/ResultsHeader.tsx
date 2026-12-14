"use client";

import { useState } from "react";
import { CriteriaChips } from "@/features/search/CriteriaChips";
import { describeCriteria } from "@/features/search/describeCriteria";
import { SearchForm } from "@/features/search/SearchForm";
import type { SearchOptions } from "@/lib/api";
import { areaName } from "@/lib/areas";
import { fill, formatCount } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import type { SearchCriteria } from "@/lib/search-criteria";
import type { ResultsPageText } from "./types";

interface ResultsHeaderProps {
  locale: Locale;
  text: ResultsPageText;
  criteria: SearchCriteria;
  options: SearchOptions;
  total: number;
}

/** Says what is being shown, and opens the search form to change it. */
export function ResultsHeader({ locale, text, criteria, options, total }: ResultsHeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const { results } = text;
  const area = options.areas.find(({ id }) => id === criteria.areaId);

  return (
    <div className="mb-6">
      <h1 className="text-3xl font-semibold">
        {area ? fill(results.titleArea, { area: areaName(area, locale) }) : results.titleAnywhere}
      </h1>
      <p role="status" className="mt-1 text-muted">
        {formatCount(total, results.count, locale)}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <CriteriaChips items={describeCriteria(criteria, text, options.areas, locale)} />
        <button
          type="button"
          aria-expanded={isEditing}
          onClick={() => setIsEditing((editing) => !editing)}
          className="text-accent underline underline-offset-4 hover:text-accent-strong"
        >
          {isEditing ? results.closeEdit : results.edit}
        </button>
      </div>
      {isEditing && (
        <div className="mt-4 max-w-2xl">
          <SearchForm
            locale={locale}
            text={text.search}
            options={options}
            initial={criteria}
            onSubmitted={() => setIsEditing(false)}
          />
        </div>
      )}
    </div>
  );
}
