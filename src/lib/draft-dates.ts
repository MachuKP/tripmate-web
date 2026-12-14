import type { StayDates } from "./dates.ts";

/** Dates while the user is still picking; either one can be missing. */
export type DraftDates = Partial<StayDates>;

/** Which date the next click on the calendar sets. */
export function nextToPick({ checkIn, checkOut }: DraftDates): keyof StayDates {
  return checkIn && !checkOut ? "checkOut" : "checkIn";
}

/** Applies a click on a `YYYY-MM-DD` day. */
export function pickDay({ checkIn, checkOut }: DraftDates, day: string): DraftDates {
  if (!checkIn) {
    // Check-in was cleared to change it, so keep check-out if it still fits.
    return checkOut && checkOut > day ? { checkIn: day, checkOut } : { checkIn: day };
  }
  const isValidCheckOut = !checkOut && day > checkIn;
  return isValidCheckOut ? { checkIn, checkOut: day } : { checkIn: day };
}

export function isComplete(draft: DraftDates): draft is StayDates {
  return Boolean(draft.checkIn && draft.checkOut);
}
