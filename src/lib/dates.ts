import { INTL_LOCALE, type Locale } from "./locales.ts";

/** A stay from check-in to check-out, as `YYYY-MM-DD` days. */
export interface StayDates {
  checkIn: string;
  checkOut: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Formats a local Date as `YYYY-MM-DD`, without shifting it to UTC. */
export function toIsoDay(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Parses `YYYY-MM-DD` as local midnight. */
export function fromIsoDay(day: string): Date {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(year, month - 1, date);
}

export function isIsoDay(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && toIsoDay(fromIsoDay(value)) === value;
}

export function countNights({ checkIn, checkOut }: StayDates): number {
  return Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / DAY_MS);
}

export function formatStayDates({ checkIn, checkOut }: StayDates, locale: Locale): string {
  const range = new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).formatRange(fromIsoDay(checkIn), fromIsoDay(checkOut));
  // Node and browsers put different kinds of space around the dash, which breaks hydration.
  return range.replace(/[\u2009\u202f]/g, " ");
}

/** Formats one day with its weekday, such as "Tue 12 Jan". */
export function formatDay(day: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(day);
}

/** Formats the month of a `YYYY-MM-DD` day, such as "September 2026". */
export function formatMonth(day: string | Date, locale: Locale): string {
  const date = typeof day === "string" ? fromIsoDay(day) : day;
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], { month: "long", year: "numeric" }).format(date);
}
