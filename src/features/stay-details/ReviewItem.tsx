import { formatMonth } from "@/lib/dates";
import type { Locale } from "@/lib/locales";
import type { Review } from "@/lib/stays";

export function ReviewItem({ locale, review }: { locale: Locale; review: Review }) {
  return (
    <li className="border-l-2 border-line pl-4">
      <p className="text-sm text-muted">{formatMonth(review.date, locale)}</p>
      <p className="mt-1 line-clamp-4 leading-relaxed wrap-anywhere">{review.text}</p>
    </li>
  );
}
