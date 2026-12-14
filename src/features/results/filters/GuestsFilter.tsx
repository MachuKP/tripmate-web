import type { Dictionary } from "@/dictionaries";
import { formatCount } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import { MAX_GUESTS } from "@/lib/search-criteria";
import { StepButton } from "./StepButton";

interface GuestsFilterProps {
  locale: Locale;
  text: Dictionary["results"]["filters"];
  value?: number;
  onChange: (guests: number | undefined) => void;
}

export function GuestsFilter({ locale, text, value = 0, onChange }: GuestsFilterProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <p className="font-medium">{text.guests}</p>
      <div className="flex items-center gap-3">
        <StepButton
          symbol="−"
          label={text.fewerGuests}
          isDisabled={value === 0}
          onClick={() => onChange(value - 1 || undefined)}
        />
        <output className="min-w-20 text-center">
          {value ? formatCount(value, text.guestCount, locale) : text.any}
        </output>
        <StepButton
          symbol="+"
          label={text.moreGuests}
          isDisabled={value === MAX_GUESTS}
          onClick={() => onChange(value + 1)}
        />
      </div>
    </div>
  );
}
