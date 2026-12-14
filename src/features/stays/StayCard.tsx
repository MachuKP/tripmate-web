import Image from "next/image";
import Link from "next/link";
import type { StayDates } from "@/lib/dates";
import { formatCount } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import { highlightsOf, type StaySummary } from "@/lib/stays";
import { getSizeFacts, propertyTypeName } from "./stayFacts";
import { StayPrice } from "./StayPrice";
import { StayRating } from "./StayRating";
import type { StayText } from "./types";

/** Without dates, long minimum stays need pointing out. */
const LONG_MINIMUM_NIGHTS = 7;

interface StayCardProps {
  locale: Locale;
  text: StayText;
  stay: StaySummary;
  areaName: string;
  href: string;
  dates?: StayDates;
  /** Load the photo at once, for cards visible when the page opens. */
  isAboveFold?: boolean;
}

/** Name on its own line, rating and details below it, and the price at the bottom right. */
export function StayCard({ locale, text, stay, areaName, href, dates, isAboveFold }: StayCardProps) {
  const facts = [
    ...getSizeFacts(stay, text, locale),
    ...highlightsOf(stay.features, 2).map((feature) => text.features[feature]),
  ];

  return (
    <article className="relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface focus-within:border-accent hover:border-accent sm:flex-row">
      <div className="relative aspect-[2/1] shrink-0 bg-raised sm:aspect-auto sm:w-64">
        <Image
          src={stay.imageUrl}
          alt=""
          fill
          sizes="(min-width: 640px) 256px, 100vw"
          loading={isAboveFold ? "eager" : "lazy"}
          className="object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <h2 className="text-lg leading-snug font-medium wrap-anywhere">
          {/* The link covers the whole card. */}
          <Link href={href} className="after:absolute after:inset-0">
            {stay.name}
          </Link>
        </h2>
        <div className="mt-3 flex flex-1 flex-col items-end justify-between gap-x-6 gap-y-3 sm:flex-row">
          <div className="w-full min-w-0 space-y-1 self-start text-sm text-muted">
            <StayRating locale={locale} text={text} rating={stay.rating} reviewCount={stay.reviewCount} />
            <p className="pt-2">
              {propertyTypeName(stay.propertyType, text)} · {areaName}
            </p>
            <p>{facts.join(" · ")}</p>
            {!dates && stay.minNights >= LONG_MINIMUM_NIGHTS && (
              <p className="font-medium text-ink">{formatCount(stay.minNights, text.minNights, locale)}</p>
            )}
          </div>
          <div className="shrink-0">
            <StayPrice locale={locale} text={text} price={stay.price} />
          </div>
        </div>
      </div>
    </article>
  );
}
