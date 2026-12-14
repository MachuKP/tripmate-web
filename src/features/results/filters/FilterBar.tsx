import { fill, formatCount } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import type { SearchCriteria } from "@/lib/search-criteria";
import type { ResultsPageText } from "../types";
import { FilterMenu } from "./FilterMenu";
import { countMoreFilters, hasFilters, NO_FILTERS } from "./filterState";
import { GuestsFilter } from "./GuestsFilter";
import { MoreFilters } from "./MoreFilters";
import { RatingFilter } from "./RatingFilter";
import { SortSelect } from "./SortSelect";

interface FilterBarProps {
  locale: Locale;
  text: ResultsPageText;
  criteria: SearchCriteria;
  onChange: (changes: Partial<SearchCriteria>) => void;
}

export function FilterBar({ locale, text, criteria, onChange }: FilterBarProps) {
  const { filters, sort, empty } = text.results;
  const { guests, rating } = criteria;
  const moreCount = countMoreFilters(criteria);

  return (
    <div role="group" aria-label={filters.label} className="relative mb-6 flex flex-wrap items-center gap-2">
      <FilterMenu label={guests ? formatCount(guests, filters.guestCount, locale) : filters.guests} isActive={!!guests}>
        <GuestsFilter locale={locale} text={filters} value={guests} onChange={(next) => onChange({ guests: next })} />
      </FilterMenu>
      <FilterMenu
        label={rating ? `★ ${fill(filters.atLeast, { value: String(rating) })}` : filters.rating}
        isActive={!!rating}
      >
        <RatingFilter text={filters} value={rating} onChange={(next) => onChange({ rating: next })} />
      </FilterMenu>
      <FilterMenu label={moreCount ? `${filters.more} (${moreCount})` : filters.more} isActive={moreCount > 0}>
        <MoreFilters text={filters} featureNames={text.stay.features} value={criteria} onChange={onChange} />
      </FilterMenu>
      {hasFilters(criteria) && (
        <button
          type="button"
          onClick={() => onChange(NO_FILTERS)}
          className="min-h-11 px-2 text-accent underline underline-offset-4 hover:text-accent-strong"
        >
          {empty.clearFilters}
        </button>
      )}
      <SortSelect text={sort} value={criteria.sort} onChange={(next) => onChange({ sort: next })} />
    </div>
  );
}
