import type { Dictionary } from "@/dictionaries";
import { areaName, type Area } from "@/lib/areas";
import { formatStayDates } from "@/lib/dates";
import { fill, formatCount } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import { formatPriceRange } from "@/lib/price-range";
import type { SearchCriteria } from "@/lib/search-criteria";

type CriteriaText = Pick<Dictionary, "search" | "results" | "stay">;

/** Puts a search into words: where, when and budget first, then any filters. */
export function describeCriteria(
  criteria: SearchCriteria,
  { search, results, stay }: CriteriaText,
  areas: Area[],
  locale: Locale,
): string[] {
  const { areaId, dates, price, guests, rating, type, bedrooms, amenities = [] } = criteria;
  const area = areas.find(({ id }) => id === areaId);
  return [
    area ? areaName(area, locale) : search.location.anywhere,
    dates ? formatStayDates(dates, locale) : search.dates.flexible,
    formatPriceRange(price ?? {}, search.budget, locale),
    guests && formatCount(guests, results.filters.guestCount, locale),
    rating && `★ ${fill(results.filters.atLeast, { value: String(rating) })}`,
    type && results.filters.types[type],
    bedrooms && `${bedrooms}+ ${results.filters.bedrooms}`,
    ...amenities.map((amenity) => stay.features[amenity]),
  ].filter((item) => typeof item === "string");
}
