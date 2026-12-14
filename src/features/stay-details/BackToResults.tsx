"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { ChevronIcon } from "@/components/ui/icons";

/** The part of the browser's Navigation API used here; TypeScript doesn't include it yet. */
interface NavigationHistory {
  currentEntry: { index: number } | null;
  entries(): { url: string | null }[];
}

interface BackToResultsProps {
  href: string;
  label: string;
}

/** Goes back when the results are the previous page, which keeps the visitor's place in the list. */
export function BackToResults({ href, label }: BackToResultsProps) {
  const router = useRouter();

  function handleClick(event: MouseEvent) {
    const isPlainClick = !event.metaKey && !event.ctrlKey && !event.shiftKey;
    if (isPlainClick && cameFrom(href)) {
      event.preventDefault();
      router.back();
    }
  }

  return (
    <Link href={href} onClick={handleClick} className="inline-flex min-h-11 items-center gap-1 text-accent hover:text-accent-strong">
      <ChevronIcon direction="left" />
      {label}
    </Link>
  );
}

function cameFrom(href: string): boolean {
  // Without this newer browser API, the link simply opens the results from the top.
  const { navigation } = window as { navigation?: NavigationHistory };
  const index = navigation?.currentEntry?.index ?? 0;
  return navigation?.entries()[index - 1]?.url === new URL(href, location.origin).href;
}
