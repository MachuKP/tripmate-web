import type { Dictionary } from "@/dictionaries";
import { SORTS, type Sort } from "@/lib/search-criteria";

interface SortSelectProps {
  text: Dictionary["results"]["sort"];
  value?: Sort;
  onChange: (sort: Sort | undefined) => void;
}

export function SortSelect({ text, value, onChange }: SortSelectProps) {
  return (
    <label className="flex items-center gap-2 sm:ml-auto">
      <span className="text-muted">{text.label}</span>
      {/* The border is on the wrapper, so the native arrow keeps its distance from it. Focus shows there too. */}
      <span className="rounded-xl border border-control bg-canvas px-3 focus-within:border-accent focus-within:ring-3 focus-within:ring-accent/35 hover:border-accent">
        <select
          value={value ?? ""}
          onChange={(event) => onChange(SORTS.find((sort) => sort === event.target.value))}
          className="min-h-11 bg-canvas outline-none"
        >
          <option value="">{text.recommended}</option>
          {SORTS.map((sort) => (
            <option key={sort} value={sort}>
              {text[sort]}
            </option>
          ))}
        </select>
      </span>
    </label>
  );
}
