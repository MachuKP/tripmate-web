import type { DayPickerProps } from "react-day-picker";
import { fromIsoDay } from "@/lib/dates";
import type { DraftDates } from "@/lib/draft-dates";

/** Tells the calendar which days to highlight, including when only one date is picked. */
export function getDayModifiers(draft: DraftDates): DayPickerProps["modifiers"] {
  const checkIn = draft.checkIn ? fromIsoDay(draft.checkIn) : undefined;
  const checkOut = draft.checkOut ? fromIsoDay(draft.checkOut) : undefined;
  const isRange = checkIn !== undefined && checkOut !== undefined;
  return {
    selected: isRange ? { from: checkIn, to: checkOut } : (checkIn ?? checkOut),
    range_middle: isRange ? { after: checkIn, before: checkOut } : undefined,
    checkIn,
    checkOut,
    onlyPicked: isRange ? undefined : (checkIn ?? checkOut),
  };
}
