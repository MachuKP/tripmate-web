import { useEffect, useRef } from "react";
import { fill } from "@/lib/format";
import type { LocationOption } from "./locationOptions";

interface LocationListItemProps {
  id: string;
  option: LocationOption;
  staysLabel: string;
  isActive: boolean;
  isSelected: boolean;
  onSelect: () => void;
}

export function LocationListItem({ id, option, staysLabel, isActive, isSelected, onSelect }: LocationListItemProps) {
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (isActive) ref.current?.scrollIntoView({ block: "nearest" });
  }, [isActive]);

  return (
    <li
      ref={ref}
      id={id}
      role="option"
      aria-selected={isSelected}
      data-active={isActive || undefined}
      onClick={onSelect}
      className="flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 hover:bg-line/50 data-active:bg-accent-soft"
    >
      <span className="min-w-0">
        <span className={`block font-medium ${isSelected ? "text-accent" : ""}`}>{option.name}</span>
        <span className="block text-sm text-muted">{option.description}</span>
      </span>
      <span className="shrink-0 text-sm text-muted tabular-nums">{fill(staysLabel, { count: option.stayCount })}</span>
    </li>
  );
}
