import { areaName, matchAreas, type Area } from "@/lib/areas";
import { formatNumber } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import type { SearchText } from "../types";

export interface LocationOption {
  /** An area id, or `"any"` for the whole city. */
  id: string;
  name: string;
  description: string;
  stayCount: string;
}

interface LocationOptionsInput {
  areas: Area[];
  totalStays: number;
  query: string;
  locale: Locale;
  text: SearchText["location"];
  descriptions: SearchText["areaDescriptions"];
}

/** Lists the choices for a query. With no match, it offers everything instead of an empty list. */
export function getLocationOptions({ areas, totalStays, query, locale, text, descriptions }: LocationOptionsInput) {
  const matches = matchAreas(areas, query, descriptions);
  const hasMatch = matches.length > 0;

  const toOption = (area: Area): LocationOption => ({
    id: area.id,
    name: areaName(area, locale),
    description: descriptions[area.id] ?? "",
    stayCount: formatNumber(area.stayCount, locale),
  });
  const anywhere: LocationOption = {
    id: "any",
    name: text.anywhere,
    description: text.anywhereDescription,
    stayCount: formatNumber(totalStays, locale),
  };

  const isFiltered = query.trim() !== "" && hasMatch;
  const options = isFiltered ? matches.map(toOption) : [anywhere, ...areas.map(toOption)];
  return { options, hasMatch };
}
