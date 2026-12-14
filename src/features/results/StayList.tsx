"use client";

import { StayCard } from "@/features/stays/StayCard";
import { areaName, type Area } from "@/lib/areas";
import { fill, formatNumber } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import { withCriteria, type SearchCriteria } from "@/lib/search-criteria";
import type { StayPage } from "@/lib/stays";
import { StayListEnd } from "./StayListEnd";
import type { ResultsPageText } from "./types";
import { useStayPages } from "./useStayPages";

/** Roughly how many cards fit on screen when the page opens. */
const CARDS_ABOVE_FOLD = 3;

interface StayListProps {
  locale: Locale;
  text: ResultsPageText;
  criteria: SearchCriteria;
  areas: Area[];
  firstPage: StayPage;
}

export function StayList({ locale, text, criteria, areas, firstPage }: StayListProps) {
  const { stays, status, loadMore, hasMore } = useStayPages(criteria, firstPage);
  const areaNames = new Map(areas.map((area) => [area.id, areaName(area, locale)]));

  return (
    <>
      <ul className="space-y-4">
        {stays.map((stay, index) => (
          <li key={stay.id}>
            <StayCard
              locale={locale}
              text={text.stay}
              stay={stay}
              areaName={areaNames.get(stay.areaId) ?? ""}
              href={withCriteria(`/${locale}/stays/${stay.id}`, criteria)}
              dates={criteria.dates}
              isAboveFold={index < CARDS_ABOVE_FOLD}
            />
          </li>
        ))}
      </ul>
      {hasMore && <StayListEnd text={text.results} status={status} onLoadMore={loadMore} />}
      <p role="status" className="sr-only">
        {stays.length > firstPage.stays.length &&
          fill(text.results.shown, {
            shown: formatNumber(stays.length, locale),
            total: formatNumber(firstPage.total, locale),
          })}
      </p>
    </>
  );
}
