import { StarIcon } from "@/components/ui/icons";
import { fill, formatCount } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import type { StayText } from "./types";

interface StayRatingProps {
  locale: Locale;
  text: StayText;
  rating: number;
  reviewCount: number;
}

export function StayRating({ locale, text, rating, reviewCount }: StayRatingProps) {
  return (
    <p className="flex items-center gap-2">
      <span
        role="img"
        aria-label={fill(text.ratingLabel, { rating: rating.toFixed(2) })}
        className="flex items-center gap-1.5 text-2xl text-ink font-semibold tabular-nums"
      >
        <StarIcon />
        {rating.toFixed(2)}
      </span>
      <span className="text-sm text-muted">{formatCount(reviewCount, text.reviews, locale)}</span>
    </p>
  );
}
