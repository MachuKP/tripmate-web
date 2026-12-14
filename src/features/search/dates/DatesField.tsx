"use client";

import { useId, useRef, useState } from "react";
import { CalendarIcon } from "@/components/ui/icons";
import { countNights, formatStayDates, type StayDates } from "@/lib/dates";
import { formatCount } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import type { SearchText } from "../types";
import type { Answer } from "../useSearchForm";
import { DatesCalendar } from "./DatesCalendar";

interface DatesFieldProps {
  locale: Locale;
  text: SearchText["dates"];
  availability: { start: string; end: string };
  value: Answer<StayDates>;
  onChange: (dates: StayDates | "any") => void;
}

const buttonClass =
  "flex min-h-13 items-center gap-3 rounded-xl border border-control px-4 text-left hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent-soft";

export function DatesField({ locale, text, availability, value, onChange }: DatesFieldProps) {
  const labelId = useId();
  const calendarId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const dates = value === "any" ? undefined : value;

  function finish(next: StayDates | "any") {
    onChange(next);
    setIsOpen(false);
  }

  function closeAndRefocus() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div role="group" aria-labelledby={labelId} className="animate-reveal">
      <p id={labelId} className="mb-2 font-medium">
        {text.label}
      </p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls={calendarId}
          aria-pressed={dates !== undefined}
          onClick={() => setIsOpen((open) => !open)}
          className={`${buttonClass} flex-1`}
        >
          <CalendarIcon />
          {dates ? <DatesSummary dates={dates} locale={locale} text={text} /> : text.choose}
        </button>
        <button type="button" aria-pressed={value === "any"} onClick={() => finish("any")} className={buttonClass}>
          {text.flexible}
        </button>
      </div>
      <div id={calendarId}>
        {isOpen && (
          <DatesCalendar
            locale={locale}
            text={text}
            availability={availability}
            value={dates}
            onComplete={(next) => {
              onChange(next);
              closeAndRefocus();
            }}
            onCancel={closeAndRefocus}
          />
        )}
      </div>
    </div>
  );
}

function DatesSummary({ dates, locale, text }: { dates: StayDates } & Pick<DatesFieldProps, "locale" | "text">) {
  return (
    <span>
      {formatStayDates(dates, locale)}
      <span className="text-muted"> · {formatCount(countNights(dates), text.nights, locale)}</span>
    </span>
  );
}
