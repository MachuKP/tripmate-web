import { useId } from "react";
import type { Locale } from "@/lib/locales";
import { formatPriceRange, type PriceRange } from "@/lib/price-range";
import type { SearchText } from "../types";
import { PriceSlider } from "./PriceSlider";

interface BudgetFieldProps {
  locale: Locale;
  text: SearchText["budget"];
  value: PriceRange;
  onChange: (price: PriceRange) => void;
}

export function BudgetField({ locale, text, value, onChange }: BudgetFieldProps) {
  const labelId = useId();
  return (
    <div role="group" aria-labelledby={labelId} className="animate-reveal">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4">
        <p id={labelId} className="font-medium">
          {text.label}
        </p>
        <p className="font-semibold text-accent">{formatPriceRange(value, text, locale)}</p>
      </div>
      <PriceSlider locale={locale} text={text} value={value} onChange={onChange} />
    </div>
  );
}
