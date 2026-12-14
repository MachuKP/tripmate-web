"use client";

import { useId, useState } from "react";
import { PinIcon } from "@/components/ui/icons";
import { areaName, type Area } from "@/lib/areas";
import { fill } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import type { SearchText } from "../types";
import type { Answer } from "../useSearchForm";
import { LocationList } from "./LocationList";
import { getLocationOptions } from "./locationOptions";
import { useCombobox } from "./useCombobox";

interface LocationFieldProps {
  locale: Locale;
  text: SearchText["location"];
  descriptions: SearchText["areaDescriptions"];
  areas: Area[];
  totalStays: number;
  value: Answer<string>;
  onChange: (areaId: string) => void;
}

export function LocationField({
  locale,
  text,
  descriptions,
  areas,
  totalStays,
  value,
  onChange,
}: LocationFieldProps) {
  const id = useId();
  const listId = `${id}-list`;
  /** What the user is typing; `null` when the input shows the chosen area. */
  const [typed, setTyped] = useState<string | null>(null);
  const query = typed ?? "";
  const { options, hasMatch } = getLocationOptions({ areas, totalStays, query, locale, text, descriptions });

  const combobox = useCombobox({
    optionCount: options.length,
    highlightFirst: hasMatch,
    onSelect: (index) => {
      onChange(options[index].id);
      setTyped(null);
    },
  });

  const selectedArea = areas.find((area) => area.id === value);
  const selectedName = value === "any" ? text.anywhere : selectedArea ? areaName(selectedArea, locale) : "";

  function handleBlur() {
    // Leaving after typing a match accepts it; anything else goes back to the last choice.
    if (combobox.isOpen && query.trim() && combobox.activeIndex >= 0) combobox.select(combobox.activeIndex);
    else combobox.close();
    setTyped(null);
  }

  return (
    <div className="relative">
      <label htmlFor={id} className="mb-2 block font-medium">
        {text.label}
      </label>
      <div className="flex h-16 items-center gap-3 rounded-xl border border-control bg-canvas px-4 text-muted focus-within:border-accent focus-within:outline-2 focus-within:outline-accent">
        <PinIcon />
        <input
          id={id}
          type="text"
          role="combobox"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={combobox.isOpen}
          aria-controls={listId}
          aria-activedescendant={
            combobox.isOpen && combobox.activeIndex >= 0 ? `${listId}-${combobox.activeIndex}` : undefined
          }
          placeholder={text.anywhere}
          value={typed ?? selectedName}
          onChange={(event) => {
            setTyped(event.target.value);
            combobox.open();
          }}
          onFocus={(event) => event.target.select()}
          onClick={combobox.open}
          onBlur={handleBlur}
          onKeyDown={combobox.handleKeyDown}
          className="h-full min-w-0 flex-1 bg-transparent text-lg text-ink outline-none placeholder:text-muted"
        />
      </div>
      {combobox.isOpen && (
        <LocationList
          id={listId}
          text={text}
          options={options}
          notice={hasMatch ? undefined : fill(text.noMatch, { query: query.trim() })}
          activeIndex={combobox.activeIndex}
          selectedId={value}
          onSelect={combobox.select}
        />
      )}
      <p role="status" className="sr-only">
        {combobox.isOpen && hasMatch && fill(text.results, { count: String(options.length) })}
      </p>
    </div>
  );
}
