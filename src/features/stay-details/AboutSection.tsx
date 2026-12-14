"use client";

import { useState } from "react";
import { Section } from "./Section";
import type { DetailsText } from "./types";

/** Longer descriptions than this start out shortened. */
const LONG_DESCRIPTION = 350;

export function AboutSection({ text, description }: { text: DetailsText; description: string }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLong = description.length > LONG_DESCRIPTION;

  return (
    <Section title={text.about}>
      <p className={`leading-relaxed whitespace-pre-line wrap-anywhere ${isLong && !isExpanded ? "line-clamp-5" : ""}`}>
        {description}
      </p>
      {isLong && (
        <button
          type="button"
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded((expanded) => !expanded)}
          className="mt-2 text-accent underline underline-offset-4 hover:text-accent-strong"
        >
          {isExpanded ? text.readLess : text.readMore}
        </button>
      )}
    </Section>
  );
}
