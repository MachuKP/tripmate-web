import { Suspense } from "react";
import { getTranslations } from "@/dictionaries";
import { ResultsPanel } from "@/features/results/ResultsPanel";
import { ResultsSkeleton } from "@/features/results/ResultsSkeleton";

export default async function SearchPage({ searchParams }: PageProps<"/[lang]/search">) {
  const { locale, dictionary } = await getTranslations();
  return (
    <section className="mx-auto w-full max-w-4xl px-5 py-8">
      <Suspense fallback={<ResultsSkeleton label={dictionary.results.loading} />}>
        <ResultsPanel locale={locale} dictionary={dictionary} searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
