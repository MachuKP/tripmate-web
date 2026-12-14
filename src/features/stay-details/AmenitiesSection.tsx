"use client";

import { useState } from "react";
import { fill } from "@/lib/format";
import { Section } from "./Section";
import type { DetailsText } from "./types";

const PREVIEW_COUNT = 10;

export function AmenitiesSection({ text, amenities }: { text: DetailsText; amenities: string[] }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const shown = isExpanded ? amenities : amenities.slice(0, PREVIEW_COUNT);
  if (amenities.length === 0) return null;

  return (
    <Section title={text.amenities}>
      <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {shown.map((amenity) => (
          <li key={amenity} className="wrap-anywhere">
            {amenity}
          </li>
        ))}
      </ul>
      {amenities.length > PREVIEW_COUNT && (
        <button
          type="button"
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded((expanded) => !expanded)}
          className="mt-3 text-accent underline underline-offset-4 hover:text-accent-strong"
        >
          {isExpanded ? text.readLess : fill(text.showAll, { count: String(amenities.length) })}
        </button>
      )}
    </Section>
  );
}
