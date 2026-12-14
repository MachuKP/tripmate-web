import { fill, formatNumber } from "./format.ts";
import type { Locale } from "./locales.ts";

/** A nightly price range in baht, both ends included. A missing end means no limit. */
export interface PriceRange {
  min?: number;
  max?: number;
}

/** The slider's points. The last one, after ฿3,500, means "no upper limit". */
export const PRICE_STOPS = [0, 500, 1000, 1500, 2000, 2500, 3000, 3500, Infinity] as const;

export const LAST_STOP = PRICE_STOPS.length - 1;

/** Slider positions for a range, as indexes into `PRICE_STOPS`. */
export function toStops({ min = 0, max = Infinity }: PriceRange): [low: number, high: number] {
  return [indexOfStop(min), indexOfStop(max)];
}

export function fromStops(low: number, high: number): PriceRange {
  const range: PriceRange = {};
  if (low > 0) range.min = PRICE_STOPS[low];
  if (high < LAST_STOP) range.max = PRICE_STOPS[high];
  return range;
}

/** Reads a range from URL values, dropping it if the slider can't show it. */
export function parsePriceRange(min: string | null, max: string | null): PriceRange {
  const low = min === null ? 0 : indexOfStop(Number(min));
  const high = max === null ? LAST_STOP : indexOfStop(Number(max));
  const isValid = low >= 0 && low < high;
  return isValid ? fromStops(low, high) : {};
}

interface PriceRangeText {
  any: string;
  upTo: string;
  from: string;
  between: string;
}

export function formatPriceRange({ min, max }: PriceRange, text: PriceRangeText, locale: Locale): string {
  const values = { min: formatBaht(min ?? 0, locale), max: formatBaht(max ?? 0, locale) };
  if (min === undefined && max === undefined) return text.any;
  if (min === undefined) return fill(text.upTo, values);
  if (max === undefined) return fill(text.from, values);
  return fill(text.between, values);
}

export function formatBaht(price: number, locale: Locale): string {
  return `฿${formatNumber(price, locale)}`;
}

function indexOfStop(price: number): number {
  return PRICE_STOPS.findIndex((stop) => stop === price);
}
