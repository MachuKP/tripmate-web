import Image from "next/image";
import Link from "next/link";
import { StarIcon } from "@/components/ui/icons";
import { longMinimumStay, propertyTypeName } from "@/features/stays/stayFacts";
import type { StayText } from "@/features/stays/types";
import { areaName, type Area } from "@/lib/areas";
import { fill } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import { formatBaht } from "@/lib/price-range";
import type { StaySummary } from "@/lib/stays";

interface ChatStayCardProps {
  locale: Locale;
  text: StayText;
  stay: StaySummary;
  area?: Area;
  href: string;
}

/** A small stay card that fits the chat. */
export function ChatStayCard({ locale, text, stay, area, href }: ChatStayCardProps) {
  const rating = stay.rating.toFixed(2);
  const place = [propertyTypeName(stay.propertyType, text), area && areaName(area, locale)].filter(Boolean);
  const minimumStay = longMinimumStay(stay, text, locale);
  return (
    <Link
      href={href}
      className="flex gap-3 overflow-hidden rounded-xl border border-line bg-canvas pr-3 hover:border-accent"
    >
      <span className="relative w-20 shrink-0 bg-raised">
        <Image src={stay.imageUrl} alt="" fill sizes="80px" className="object-cover" />
      </span>
      <span className="min-w-0 flex-1 py-2.5">
        <span className="line-clamp-2 leading-snug font-medium wrap-anywhere">{stay.name}</span>
        <span className="mt-0.5 block truncate text-sm text-muted">{place.join(" · ")}</span>
        {minimumStay && <span className="block text-sm font-medium">{minimumStay}</span>}
        <span className="mt-1.5 flex items-center justify-between gap-2 tabular-nums">
          <span
            role="img"
            aria-label={fill(text.ratingLabel, { rating })}
            className="flex items-center gap-1 font-semibold"
          >
            <StarIcon />
            {rating}
          </span>
          <span>
            <span className="font-semibold">{formatBaht(stay.price, locale)}</span>{" "}
            <span className="text-sm text-muted">{text.perNight}</span>
          </span>
        </span>
      </span>
    </Link>
  );
}
