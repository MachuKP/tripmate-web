import { Suspense } from "react";
import { getTranslations } from "@/dictionaries";
import { StayPanel } from "@/features/stay-details/StayPanel";

export default async function StayPage({ params, searchParams }: PageProps<"/[lang]/stays/[id]">) {
  const { locale, dictionary } = await getTranslations();
  const stayId = params.then(({ id }) => id);
  return (
    <Suspense
      fallback={
        <p aria-busy="true" className="mx-auto w-full max-w-4xl px-5 py-8 text-muted">
          {dictionary.stayDetails.loading}
        </p>
      }
    >
      <StayPanel locale={locale} dictionary={dictionary} stayId={stayId} searchParams={searchParams} />
    </Suspense>
  );
}
