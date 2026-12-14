import type { MouseEvent } from "react";
import { fill } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import { formatBaht, fromStops, LAST_STOP, PRICE_STOPS, toStops, type PriceRange } from "@/lib/price-range";
import type { SearchText } from "../types";
import { PriceHandle } from "./PriceHandle";
import { PriceScale } from "./PriceScale";

interface PriceSliderProps {
  locale: Locale;
  text: SearchText["budget"];
  value: PriceRange;
  onChange: (price: PriceRange) => void;
}

const toPercent = (stop: number) => (stop / LAST_STOP) * 100;

/** Two handles on one track. They stay at least one step apart. */
export function PriceSlider({ locale, text, value, onChange }: PriceSliderProps) {
  const [low, high] = toStops(value);

  const setLow = (stop: number) => onChange(fromStops(Math.min(stop, high - 1), high));
  const setHigh = (stop: number) => onChange(fromStops(low, Math.max(stop, low + 1)));

  function describeStop(stop: number): string {
    if (stop === LAST_STOP) return text.noLimit;
    return formatBaht(PRICE_STOPS[stop], locale);
  }

  /** Clicking the track moves whichever handle is closer. */
  function handleTrackClick(event: MouseEvent<HTMLDivElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const stop = Math.round(((event.clientX - left) / width) * LAST_STOP);
    if (Math.abs(stop - low) < Math.abs(stop - high)) setLow(stop);
    else setHigh(stop);
  }

  return (
    <div>
      <div className="relative h-7">
        {/* Inset by half a handle, so the track lines up with the handles' centres. */}
        <div onClick={handleTrackClick} className="absolute inset-x-3.5 inset-y-0 flex cursor-pointer items-center">
          <div className="relative h-1.5 w-full rounded-full bg-line">
            <div
              className="absolute inset-y-0 rounded-full bg-accent"
              style={{ left: `${toPercent(low)}%`, right: `${100 - toPercent(high)}%` }}
            />
          </div>
        </div>
        <PriceHandle label={text.minimum} stop={low} description={describeStop(low)} onChange={setLow} />
        <PriceHandle label={text.maximum} stop={high} description={describeStop(high)} onChange={setHigh} />
      </div>
      <PriceScale locale={locale} lastLabel={fill(text.over, { price: formatBaht(PRICE_STOPS[LAST_STOP - 1], locale) })} />
    </div>
  );
}
