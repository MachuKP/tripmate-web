import Image from "next/image";
import { propertyTypeName } from "@/features/stays/stayFacts";
import { StayRating } from "@/features/stays/StayRating";
import type { StayText } from "@/features/stays/types";
import type { StayDates } from "@/lib/dates";
import type { Locale } from "@/lib/locales";
import type { StayDetails } from "@/lib/stays";
import { AboutSection } from "./AboutSection";
import { AmenitiesSection } from "./AmenitiesSection";
import { BackToResults } from "./BackToResults";
import { KeyFacts } from "./KeyFacts";
import { NearbySection } from "./NearbySection";
import { PriceBox } from "./PriceBox";
import { ReviewsSection } from "./ReviewsSection";
import type { DetailsText } from "./types";

interface StayViewProps {
  locale: Locale;
  text: StayText;
  detailsText: DetailsText;
  stay: StayDetails;
  areaName: string;
  dates?: StayDates;
  resultsHref: string;
}

export function StayView({ locale, text, detailsText, stay, areaName, dates, resultsHref }: StayViewProps) {
  return (
    <article className="mx-auto w-full max-w-5xl px-5 py-6">
      <BackToResults href={resultsHref} label={detailsText.back} />
      <div className="relative mt-4 aspect-[3/2] overflow-hidden rounded-2xl bg-raised sm:aspect-[5/2]">
        <Image
          src={stay.imageUrl}
          alt={text.photo}
          fill
          sizes="(min-width: 1024px) 984px, 100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover"
        />
      </div>

      <header className="mt-6 space-y-3">
        <h1 className="text-3xl leading-tight font-semibold wrap-anywhere">{stay.name}</h1>
        <p className="text-muted">
          {propertyTypeName(stay.propertyType, text)} · {areaName}
        </p>
        <StayRating locale={locale} text={text} rating={stay.rating} reviewCount={stay.reviewCount} />
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_20rem]">
        <PriceBox locale={locale} text={text} detailsText={detailsText} stay={stay} dates={dates} />
        <div className="min-w-0 space-y-10 lg:order-first">
          <KeyFacts locale={locale} text={text} stay={stay} />
          {stay.description && <AboutSection text={detailsText} description={stay.description} />}
          <AmenitiesSection text={detailsText} amenities={stay.amenities} />
          <ReviewsSection locale={locale} text={detailsText} stay={stay} />
          <NearbySection locale={locale} text={detailsText} nearby={stay.nearby} />
        </div>
      </div>
    </article>
  );
}
