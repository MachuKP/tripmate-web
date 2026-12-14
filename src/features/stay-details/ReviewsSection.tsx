import type { Locale } from "@/lib/locales";
import type { StayDetails } from "@/lib/stays";
import { ReviewItem } from "./ReviewItem";
import { ScoreBar } from "./ScoreBar";
import { Section } from "./Section";
import type { DetailsText } from "./types";

interface ReviewsSectionProps {
  locale: Locale;
  text: DetailsText;
  stay: StayDetails;
}

export function ReviewsSection({ locale, text, stay }: ReviewsSectionProps) {
  return (
    <Section title={text.ratings}>
      <dl className="mb-6 grid gap-4 sm:grid-cols-3">
        <ScoreBar label={text.overall} score={stay.rating} />
        {stay.ratingLocation > 0 && <ScoreBar label={text.location} score={stay.ratingLocation} />}
        {stay.ratingCleanliness > 0 && <ScoreBar label={text.cleanliness} score={stay.ratingCleanliness} />}
      </dl>
      <ul className="space-y-5">
        {stay.reviews.map((review) => (
          <ReviewItem key={`${review.date}${review.text}`} locale={locale} review={review} />
        ))}
      </ul>
    </Section>
  );
}
