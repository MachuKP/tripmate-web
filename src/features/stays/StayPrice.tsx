import type { Locale } from "@/lib/locales";
import { formatBaht } from "@/lib/price-range";
import type { StayText } from "./types";

interface StayPriceProps {
  locale: Locale;
  text: StayText;
  price: number;
}

export function StayPrice({ locale, text, price }: StayPriceProps) {
  return (
    <p>
      <span className="text-2xl font-semibold tabular-nums">{formatBaht(price, locale)}</span>{" "}
      <span className="text-sm text-muted">{text.perNight}</span>
    </p>
  );
}
