import type { Locale } from "./locales.ts";

/** A part of Bangkok, as returned by the API. */
export interface Area {
  id: string;
  name: string;
  nameTh: string;
  stayCount: number;
}

export function areaName(area: Area, locale: Locale): string {
  return locale === "th" ? area.nameTh : area.name;
}

/** Finds areas by English name, Thai name or description, in any letter case. */
export function matchAreas(
  areas: Area[],
  query: string,
  descriptions: Record<string, string>,
): Area[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return areas;
  const byName = areas.filter((area) => `${area.name} ${area.nameTh}`.toLowerCase().includes(needle));
  const byDescription = areas.filter(
    (area) => !byName.includes(area) && descriptions[area.id]?.toLowerCase().includes(needle),
  );
  return [...byName, ...byDescription];
}
