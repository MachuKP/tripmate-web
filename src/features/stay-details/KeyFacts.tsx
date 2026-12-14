import { getSizeFacts } from "@/features/stays/stayFacts";
import type { StayText } from "@/features/stays/types";
import { formatCount } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import type { StaySummary } from "@/lib/stays";

interface KeyFactsProps {
  locale: Locale;
  text: StayText;
  stay: StaySummary;
}

export function KeyFacts({ locale, text, stay }: KeyFactsProps) {
  const facts = [
    ...getSizeFacts(stay, text, locale),
    // The bed count is for the whole room, so it would mislead when only one bed is for sale.
    ...(stay.perBed ? [] : [formatCount(stay.beds, text.beds, locale)]),
    formatCount(stay.minNights, text.minNights, locale),
  ];
  return (
    <ul className="flex flex-wrap gap-2">
      {facts.map((fact) => (
        <li key={fact} className="rounded-xl border border-line bg-surface px-4 py-2">
          {fact}
        </li>
      ))}
    </ul>
  );
}
