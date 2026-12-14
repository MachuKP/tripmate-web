import type { SearchText } from "../types";
import { LocationListItem } from "./LocationListItem";
import type { LocationOption } from "./locationOptions";

interface LocationListProps {
  id: string;
  text: SearchText["location"];
  options: LocationOption[];
  /** Explains why the list isn't filtered, when nothing matched. */
  notice?: string;
  activeIndex: number;
  selectedId?: string;
  onSelect: (index: number) => void;
}

export function LocationList({ id, text, options, notice, activeIndex, selectedId, onSelect }: LocationListProps) {
  return (
    <div
      // Browsers let Tab stop on scrollable boxes; skip it so Tab goes to the next question.
      tabIndex={-1}
      // Keep focus in the input while the list is clicked or scrolled.
      onMouseDown={(event) => event.preventDefault()}
      className="absolute inset-x-0 top-full z-10 mt-2 max-h-96 overflow-y-auto rounded-xl border border-line bg-raised p-2 shadow-2xl shadow-black/50"
    >
      {notice && (
        <p role="alert" className="px-3 py-2 text-muted">
          {notice}
        </p>
      )}
      <ul id={id} role="listbox" aria-label={text.listLabel}>
        {options.map((option, index) => (
          <LocationListItem
            key={option.id}
            id={`${id}-${index}`}
            option={option}
            staysLabel={text.stays}
            isActive={index === activeIndex}
            isSelected={option.id === selectedId}
            onSelect={() => onSelect(index)}
          />
        ))}
      </ul>
    </div>
  );
}
