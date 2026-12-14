"use client";

import { useRouter } from "next/navigation";
import type { SubmitEvent } from "react";
import type { SearchOptions } from "@/lib/api";
import type { Locale } from "@/lib/locales";
import { withCriteria, type SearchCriteria } from "@/lib/search-criteria";
import { BudgetField } from "./budget/BudgetField";
import { DatesField } from "./dates/DatesField";
import { LocationField } from "./location/LocationField";
import type { SearchText } from "./types";
import { useSearchForm } from "./useSearchForm";

interface SearchFormProps {
  locale: Locale;
  text: SearchText;
  options: SearchOptions;
  /** An earlier search to change. Its other filters are kept. */
  initial?: SearchCriteria;
  onSubmitted?: () => void;
}

/** Asks one question at a time: where, then when, then budget. */
export function SearchForm({ locale, text, options, initial, onSubmitted }: SearchFormProps) {
  const router = useRouter();
  const form = useSearchForm(initial);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (form.areaId === undefined) return;
    router.push(withCriteria(`/${locale}/search`, form.criteria));
    onSubmitted?.();
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={text.formLabel}
      className="flex flex-col gap-6 rounded-2xl border border-line bg-surface p-5 sm:p-6"
    >
      <LocationField
        locale={locale}
        text={text.location}
        descriptions={text.areaDescriptions}
        areas={options.areas}
        totalStays={options.totalStays}
        value={form.areaId}
        onChange={form.setAreaId}
      />
      {form.showDates && (
        <DatesField
          locale={locale}
          text={text.dates}
          availability={options.availability}
          value={form.dates}
          onChange={form.setDates}
        />
      )}
      {form.showBudget && (
        <BudgetField locale={locale} text={text.budget} value={form.price} onChange={form.setPrice} />
      )}
      {form.showDates && (
        <button
          type="submit"
          className="h-13 animate-reveal rounded-xl bg-accent font-semibold text-on-accent hover:bg-accent-strong"
        >
          {text.submit}
        </button>
      )}
    </form>
  );
}
