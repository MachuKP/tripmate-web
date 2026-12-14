import { MessagePage } from "@/components/ui/MessagePage";
import type { Dictionary } from "@/dictionaries";
import { getSearchOptions, getStay, orUndefined } from "@/lib/api";
import { areaName } from "@/lib/areas";
import type { Locale } from "@/lib/locales";
import { readCriteria, type PageSearchParams } from "@/lib/page-params";
import { withCriteria } from "@/lib/search-criteria";
import { StayView } from "./StayView";

interface StayPanelProps {
  locale: Locale;
  dictionary: Dictionary;
  stayId: Promise<string>;
  searchParams: PageSearchParams;
}

/** Loads one stay, or explains why it can't be shown. */
export async function StayPanel({ locale, dictionary, stayId, searchParams }: StayPanelProps) {
  const { stay: text, stayDetails } = dictionary;
  const [id, criteria] = await Promise.all([stayId, readCriteria(searchParams)]);
  const resultsHref = withCriteria(`/${locale}/search`, criteria);
  const data = await orUndefined(Promise.all([getStay(id, criteria), getSearchOptions()]));

  const stay = data?.[0];
  if (!data || !stay) {
    return (
      <MessagePage
        title={stayDetails.notFoundTitle}
        message={data ? stayDetails.notFound : stayDetails.loadError}
        backHref={resultsHref}
        backLabel={stayDetails.back}
      />
    );
  }

  const area = data[1].areas.find((option) => option.id === stay.areaId);
  return (
    <>
      <title>{`${stay.name} | Tripmate`}</title>
      <StayView
        locale={locale}
        text={text}
        detailsText={stayDetails}
        stay={stay}
        areaName={area ? areaName(area, locale) : ""}
        dates={criteria.dates}
        resultsHref={resultsHref}
      />
    </>
  );
}
