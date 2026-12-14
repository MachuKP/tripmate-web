import { formatDay, fromIsoDay, type StayDates } from "@/lib/dates";
import { nextToPick, type DraftDates } from "@/lib/draft-dates";
import type { Locale } from "@/lib/locales";
import type { SearchText } from "../types";
import { PickedDate } from "./PickedDate";

interface PickedDatesProps {
  locale: Locale;
  text: SearchText["dates"];
  draft: DraftDates;
  onClear: (date: keyof StayDates) => void;
}

/** Shows the dates picked so far. Clicking one clears it, so it can be picked again. */
export function PickedDates({ locale, text, draft, onClear }: PickedDatesProps) {
  const next = nextToPick(draft);
  return (
    <div aria-live="polite" className="mb-4 grid grid-cols-2 gap-2">
      {(["checkIn", "checkOut"] as const).map((date) => {
        const day = draft[date];
        return (
          <PickedDate
            key={date}
            label={text[date]}
            value={day && formatDay(fromIsoDay(day), locale)}
            placeholder={text.selectDate}
            changeLabel={text.change}
            isNext={date === next}
            onClear={() => onClear(date)}
          />
        );
      })}
    </div>
  );
}
