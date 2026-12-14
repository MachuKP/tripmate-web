"use client";

import { useEffect, useRef, useState } from "react";
import { DayPicker } from "react-day-picker";
import { enGB, th } from "react-day-picker/locale";
import { ChevronIcon } from "@/components/ui/icons";
import { formatMonth, fromIsoDay, toIsoDay, type StayDates } from "@/lib/dates";
import { isComplete, pickDay, type DraftDates } from "@/lib/draft-dates";
import type { Locale } from "@/lib/locales";
import type { SearchText } from "../types";
import { CalendarDay, DayLabelsContext } from "./CalendarDay";
import { calendarClassNames, pickedDayClassNames } from "./calendarClassNames";
import { getDayModifiers } from "./dayModifiers";
import { PickedDates } from "./PickedDates";

const CALENDAR_LOCALE = { en: enGB, th };

interface DatesCalendarProps {
  locale: Locale;
  text: SearchText["dates"];
  availability: { start: string; end: string };
  value?: StayDates;
  onComplete: (dates: StayDates) => void;
  onCancel: () => void;
}

/** Picks check-in, then check-out. Days we have no data for can't be chosen. */
export function DatesCalendar({ locale, text, availability, value, onComplete, onCancel }: DatesCalendarProps) {
  const [draft, setDraft] = useState<DraftDates>(value ?? {});
  const ref = useRef<HTMLDivElement>(null);
  const today = toIsoDay(new Date());
  const firstDay = fromIsoDay(today > availability.start ? today : availability.start);
  const lastDay = fromIsoDay(availability.end);
  const [month, setMonth] = useState(value ? fromIsoDay(value.checkIn) : firstDay);

  // The calendar is tall, so make sure all of it is on screen when it opens.
  useEffect(() => {
    ref.current?.scrollIntoView({ block: "nearest" });
  }, []);

  function handlePick(day: Date) {
    const next = pickDay(draft, toIsoDay(day));
    setDraft(next);
    if (isComplete(next)) onComplete(next);
  }

  function handleClear(date: keyof StayDates) {
    const day = draft[date];
    if (!day) return;
    setDraft({ ...draft, [date]: undefined });
    setMonth(fromIsoDay(day));
  }

  return (
    <div
      ref={ref}
      role="group"
      aria-label={text.calendarLabel}
      onKeyDown={(event) => event.key === "Escape" && onCancel()}
      className="mt-2 scroll-my-4 animate-reveal rounded-xl border border-line bg-raised p-4"
    >
      <PickedDates locale={locale} text={text} draft={draft} onClear={handleClear} />
      <DayLabelsContext value={{ checkIn: text.checkInShort, checkOut: text.checkOutShort }}>
        <DayPicker
          autoFocus
          onDayClick={handlePick}
          month={month}
          onMonthChange={setMonth}
          startMonth={firstDay}
          endMonth={lastDay}
          disabled={{ before: firstDay, after: lastDay }}
          locale={CALENDAR_LOCALE[locale]}
          formatters={{ formatCaption: (month) => formatMonth(month, locale) }}
          labels={{ labelPrevious: () => text.previousMonth, labelNext: () => text.nextMonth }}
          modifiers={getDayModifiers(draft)}
          modifiersClassNames={pickedDayClassNames}
          components={{
            DayButton: CalendarDay,
            Chevron: ({ orientation }) => <ChevronIcon direction={orientation === "left" ? "left" : "right"} />,
          }}
          classNames={calendarClassNames}
        />
      </DayLabelsContext>
    </div>
  );
}
