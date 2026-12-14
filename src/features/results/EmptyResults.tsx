import type { Dictionary } from "@/dictionaries";
import type { SearchCriteria } from "@/lib/search-criteria";
import { hasFilters, NO_FILTERS } from "./filters/filterState";

interface EmptyResultsProps {
  text: Dictionary["results"]["empty"];
  criteria: SearchCriteria;
  onChange: (changes: Partial<SearchCriteria>) => void;
}

/** Offers one-click ways out, only for limits that are actually set. */
export function EmptyResults({ text, criteria, onChange }: EmptyResultsProps) {
  const { dates, price, areaId } = criteria;
  const fixes: { label: string; changes: Partial<SearchCriteria> }[] = [];
  if (hasFilters(criteria)) fixes.push({ label: text.clearFilters, changes: NO_FILTERS });
  if (price?.min || price?.max) fixes.push({ label: text.anyPrice, changes: { price: undefined } });
  if (dates) fixes.push({ label: text.removeDates, changes: { dates: undefined } });
  if (areaId) fixes.push({ label: text.anyArea, changes: { areaId: undefined } });

  return (
    <div className="rounded-2xl border border-line bg-surface p-6 text-center sm:p-10">
      <h2 className="text-xl font-medium">{text.title}</h2>
      {fixes.length > 0 && <p className="mt-2 text-muted">{text.hint}</p>}
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {fixes.map(({ label, changes }) => (
          <button
            key={label}
            type="button"
            onClick={() => onChange(changes)}
            className="min-h-11 rounded-xl border border-control px-4 hover:border-accent"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
