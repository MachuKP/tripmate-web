import { useState } from "react";
import type { StayDates } from "@/lib/dates";
import type { PriceRange } from "@/lib/price-range";
import type { SearchCriteria } from "@/lib/search-criteria";

/** `undefined` means not answered yet; `"any"` means the user doesn't mind. */
export type Answer<T> = T | "any" | undefined;

/** Holds the answers and decides which question to show next. Pass `initial` to change an earlier search. */
export function useSearchForm(initial?: SearchCriteria) {
  const [areaId, setAreaId] = useState<Answer<string>>(initial && (initial.areaId ?? "any"));
  const [dates, setDates] = useState<Answer<StayDates>>(initial && (initial.dates ?? "any"));
  const [price, setPrice] = useState<PriceRange>(initial?.price ?? {});

  const criteria: SearchCriteria = {
    ...initial,
    areaId: valueOf(areaId),
    dates: valueOf(dates),
    price,
  };

  return {
    areaId,
    setAreaId,
    dates,
    setDates,
    price,
    setPrice,
    criteria,
    showDates: areaId !== undefined,
    showBudget: areaId !== undefined && dates !== undefined,
  };
}

function valueOf<T>(answer: Answer<T>): T | undefined {
  return answer === "any" ? undefined : answer;
}
