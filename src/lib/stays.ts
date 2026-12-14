import type { Feature } from "./search-criteria.ts";

/** A stay as shown on a card. */
export interface StaySummary {
  id: string;
  name: string;
  areaId: string;
  propertyType: string;
  /** Typical price per night, in baht. */
  price: number;
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: string;
  rating: number;
  reviewCount: number;
  minNights: number;
  /** The price is for one bed in a shared room, not the whole room. */
  perBed: boolean;
  features: Feature[];
  imageUrl: string;
}

export interface StayPage {
  total: number;
  stays: StaySummary[];
}

export interface Review {
  date: string;
  text: string;
}

export interface Place {
  name: string;
  nameTh: string;
  type: "see" | "do" | "buy" | "eat" | "drink";
  /** Straight-line distance in metres. */
  distance: number;
}

/** Everything the info page shows. */
export interface StayDetails extends StaySummary {
  description: string;
  amenities: string[];
  ratingLocation: number;
  ratingCleanliness: number;
  listingUrl: string;
  /** Whether it is free on the chosen dates; `null` without dates. */
  available: boolean | null;
  reviews: Review[];
  nearby: { eat: Place[]; see: Place[] };
}

/** The features worth a place on the small card, most wanted first. */
const HIGHLIGHTS: Feature[] = ["pool", "gym", "kitchen", "workspace", "parking"];

export function highlightsOf(features: Feature[], count: number): Feature[] {
  return HIGHLIGHTS.filter((feature) => features.includes(feature)).slice(0, count);
}

/** Reads source text such as "1.5 shared baths". Returns `null` if it has no number. */
export function parseBathrooms(text: string): { count: number; isShared: boolean } | null {
  const count = Number.parseFloat(text);
  return Number.isNaN(count) ? null : { count, isShared: /shared/i.test(text) };
}
