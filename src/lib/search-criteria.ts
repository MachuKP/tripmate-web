import { countNights, isIsoDay, type StayDates } from "./dates.ts";
import { parsePriceRange, type PriceRange } from "./price-range.ts";

export const MAX_GUESTS = 16;

/** Nearly every stay scores above 4.5, so lower cut-offs would filter nothing. */
export const RATINGS = [4.7, 4.8, 4.9] as const;
export const BEDROOMS = [2, 3] as const;
export const STAY_TYPES = ["entire", "private"] as const;
export const SORTS = ["rating", "price"] as const;
export const FEATURES = [
  "kitchen",
  "workspace",
  "parking",
  "self-check-in",
  "pool",
  "gym",
  "bathtub",
  "crib",
  "pets",
] as const;

export type Rating = (typeof RATINGS)[number];
export type Bedrooms = (typeof BEDROOMS)[number];
export type StayType = (typeof STAY_TYPES)[number];
export type Sort = (typeof SORTS)[number];
export type Feature = (typeof FEATURES)[number];

/** Filters on the results page. */
export interface StayFilters {
  guests?: number;
  rating?: Rating;
  type?: StayType;
  bedrooms?: Bedrooms;
  amenities?: Feature[];
}

/** What to search for. A missing field means "any", or the recommended order for `sort`. */
export interface SearchCriteria extends StayFilters {
  areaId?: string;
  dates?: StayDates;
  price?: PriceRange;
  sort?: Sort;
}

/** Search criteria live in the URL, so results can be shared and Back works. The API reads the same names. */
export function toSearchParams(criteria: SearchCriteria): URLSearchParams {
  const { areaId, dates, price, guests, rating, type, bedrooms, amenities, sort } = criteria;
  const values = {
    area: areaId,
    checkin: dates?.checkIn,
    checkout: dates?.checkOut,
    price_min: price?.min,
    price_max: price?.max,
    guests,
    rating,
    type,
    bedrooms,
    amenities: amenities?.join(",") || undefined,
    sort,
  };
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(values)) {
    if (value !== undefined) params.set(name, String(value));
  }
  return params;
}

/** Reads criteria back from a URL, dropping anything invalid. */
export function parseSearchParams(params: URLSearchParams): SearchCriteria {
  const guests = Number(params.get("guests"));
  const amenities = params.get("amenities")?.split(",") ?? [];
  return {
    areaId: params.get("area") ?? undefined,
    dates: parseDates(params.get("checkin"), params.get("checkout")),
    price: parsePriceRange(params.get("price_min"), params.get("price_max")),
    guests: Number.isInteger(guests) && guests > 0 && guests <= MAX_GUESTS ? guests : undefined,
    rating: oneOf(RATINGS, params.get("rating")),
    type: oneOf(STAY_TYPES, params.get("type")),
    bedrooms: oneOf(BEDROOMS, params.get("bedrooms")),
    amenities: FEATURES.filter((feature) => amenities.includes(feature)),
    sort: oneOf(SORTS, params.get("sort")),
  };
}

/** Adds a query string to a path, or nothing when searching for anything. */
export function withCriteria(path: string, criteria: SearchCriteria): string {
  const query = toSearchParams(criteria).toString();
  return query ? `${path}?${query}` : path;
}

function oneOf<T extends string | number>(options: readonly T[], value: string | null): T | undefined {
  return options.find((option) => String(option) === value);
}

function parseDates(checkIn: string | null, checkOut: string | null): StayDates | undefined {
  if (!checkIn || !checkOut || !isIsoDay(checkIn) || !isIsoDay(checkOut)) return undefined;
  const dates = { checkIn, checkOut };
  const nights = countNights(dates);
  return nights > 0 && nights <= 365 ? dates : undefined;
}
