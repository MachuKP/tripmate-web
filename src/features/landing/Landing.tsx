import { Suspense } from "react";
import type { Dictionary } from "@/dictionaries";
import { OpenChatButton } from "@/features/chat/OpenChatButton";
import { SearchPanel } from "@/features/search/SearchPanel";
import { SearchFormSkeleton } from "@/features/search/SearchFormSkeleton";
import type { Locale } from "@/lib/locales";

interface LandingProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function Landing({ locale, dictionary }: LandingProps) {
  const { landing, search } = dictionary;
  return (
    <section className="mx-auto w-full max-w-2xl px-5 pt-[9vh] pb-24">
      <h1 className="text-center text-4xl leading-tight font-semibold text-balance sm:text-5xl sm:leading-tight">
        {landing.title}
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-center text-lg text-pretty text-muted">{landing.description}</p>

      <div className="mt-10">
        <Suspense fallback={<SearchFormSkeleton label={search.location.label} />}>
          <SearchPanel locale={locale} text={search} />
        </Suspense>
      </div>

      <p className="mt-6 text-center text-muted">
        {landing.chatPrompt}{" "}
        <OpenChatButton className="text-accent underline underline-offset-4 hover:text-accent-strong">
          {landing.chatLink}
        </OpenChatButton>
      </p>
    </section>
  );
}
