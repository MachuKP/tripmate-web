import { formatCount } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import { parseBathrooms, type StaySummary } from "@/lib/stays";
import type { StayText } from "./types";

/** Size facts in words, such as "2 adults", "1 bedroom" and "1 bathroom". */
export function getSizeFacts(stay: StaySummary, text: StayText, locale: Locale): string[] {
  const bathrooms = parseBathrooms(stay.bathrooms);
  const space = stay.perBed
    ? [text.sharedRoomBed]
    : [
        formatCount(stay.guests, text.guests, locale),
        stay.bedrooms === 0 ? text.studio : formatCount(stay.bedrooms, text.bedrooms, locale),
      ];
  return [
    ...space,
    bathrooms && formatCount(bathrooms.count, bathrooms.isShared ? text.sharedBathrooms : text.bathrooms, locale),
  ].filter((fact) => fact !== null);
}

const LONG_MINIMUM_NIGHTS = 7;

/** "14 nights minimum" when a stay needs a week or more, as that rules it out for most trips. */
export function longMinimumStay(stay: StaySummary, text: StayText, locale: Locale): string | null {
  return stay.minNights >= LONG_MINIMUM_NIGHTS ? formatCount(stay.minNights, text.minNights, locale) : null;
}

export function propertyTypeName(propertyType: string, text: StayText): string {
  return text.propertyTypes[propertyType] ?? propertyType;
}
