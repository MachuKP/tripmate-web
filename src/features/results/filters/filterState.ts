import type { StayFilters } from "@/lib/search-criteria";

export const NO_FILTERS = {
  guests: undefined,
  rating: undefined,
  type: undefined,
  bedrooms: undefined,
  amenities: undefined,
} satisfies Record<keyof StayFilters, undefined>;

/** How many of the choices under "More filters" are set. */
export function countMoreFilters({ type, bedrooms, amenities = [] }: StayFilters): number {
  return Number(Boolean(type)) + Number(Boolean(bedrooms)) + amenities.length;
}

export function hasFilters(filters: StayFilters): boolean {
  return Boolean(filters.guests || filters.rating) || countMoreFilters(filters) > 0;
}
