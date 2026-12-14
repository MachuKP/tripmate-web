import type { Locale } from "@/lib/locales";
import { formatBaht, LAST_STOP, PRICE_STOPS } from "@/lib/price-range";

interface PriceScaleProps {
  locale: Locale;
  /** Label for the last point, which has no upper limit. */
  lastLabel: string;
}

/** A mark for every step, with a price on every second one so it fits on a phone. */
export function PriceScale({ locale, lastLabel }: PriceScaleProps) {
  return (
    <div aria-hidden="true" className="relative mx-3.5 mt-1 h-8 text-sm text-muted tabular-nums">
      {PRICE_STOPS.map((price, stop) => (
        <span
          key={price}
          className="absolute flex -translate-x-1/2 flex-col items-center gap-0.5 whitespace-nowrap"
          style={{ left: `${(stop / LAST_STOP) * 100}%` }}
        >
          <span className="h-1.5 w-px bg-control" />
          {stop % 2 === 0 && (stop === LAST_STOP ? lastLabel : formatBaht(price, locale))}
        </span>
      ))}
    </div>
  );
}
