import type { Locale } from "@/lib/locales";
import type { StayDetails } from "@/lib/stays";
import { PlaceList } from "./PlaceList";
import { Section } from "./Section";
import type { DetailsText } from "./types";

interface NearbySectionProps {
  locale: Locale;
  text: DetailsText;
  nearby: StayDetails["nearby"];
}

export function NearbySection({ locale, text, nearby }: NearbySectionProps) {
  if (nearby.eat.length + nearby.see.length === 0) return null;
  return (
    <Section title={text.nearby}>
      <p className="-mt-2 mb-4 text-sm text-muted">{text.nearbyHint}</p>
      <div className="grid gap-6 sm:grid-cols-2">
        <PlaceList locale={locale} text={text} title={text.eat} places={nearby.eat} />
        <PlaceList locale={locale} text={text} title={text.see} places={nearby.see} />
      </div>
    </Section>
  );
}
