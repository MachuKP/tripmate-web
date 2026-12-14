import { fill, formatNumber } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import type { Place } from "@/lib/stays";
import type { DetailsText } from "./types";

interface PlaceListProps {
  locale: Locale;
  text: DetailsText;
  title: string;
  places: Place[];
}

export function PlaceList({ locale, text, title, places }: PlaceListProps) {
  if (places.length === 0) return null;
  return (
    <div>
      <h3 className="mb-2 font-medium">{title}</h3>
      <ul className="space-y-2">
        {places.map((place) => (
          <li key={`${place.name}${place.distance}`} className="flex justify-between gap-4">
            <span>{locale === "th" && place.nameTh ? place.nameTh : place.name}</span>
            <span className="shrink-0 text-muted tabular-nums">
              {fill(text.metres, { count: formatNumber(place.distance, locale) })}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
