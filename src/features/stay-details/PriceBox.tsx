import { StayPrice } from "@/features/stays/StayPrice";
import type { StayText } from "@/features/stays/types";
import { formatStayDates, type StayDates } from "@/lib/dates";
import type { Locale } from "@/lib/locales";
import type { StayDetails } from "@/lib/stays";
import type { DetailsText } from "./types";

interface PriceBoxProps {
  locale: Locale;
  text: StayText;
  detailsText: DetailsText;
  stay: StayDetails;
  dates?: StayDates;
}

export function PriceBox({ locale, text, detailsText, stay, dates }: PriceBoxProps) {
  return (
    <aside className="h-fit space-y-4 rounded-2xl border border-line bg-surface p-5 lg:sticky lg:top-22">
      <StayPrice locale={locale} text={text} price={stay.price} />
      {dates && (
        <p>
          {formatStayDates(dates, locale)}
          <span className={`block font-medium ${stay.available ? "text-accent" : ""}`}>
            {stay.available ? detailsText.available : detailsText.unavailable}
          </span>
        </p>
      )}
      <a
        href={stay.listingUrl}
        target="_blank"
        rel="noreferrer"
        className="grid h-13 place-items-center rounded-xl bg-accent font-semibold text-on-accent hover:bg-accent-strong"
      >
        {detailsText.viewListing}
      </a>
      <p className="text-sm text-muted">{detailsText.noBooking}</p>
    </aside>
  );
}
