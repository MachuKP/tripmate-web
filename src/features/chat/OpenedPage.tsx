import Link from "next/link";
import { fill } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import type { ChatText } from "./types";

interface OpenedPageProps {
  locale: Locale;
  text: ChatText;
  path: string;
  stayName?: string;
}

/** Says which page the AI opened, with a link to return to it. */
export function OpenedPage({ locale, text, path, stayName }: OpenedPageProps) {
  return (
    <p className="border-l-2 border-accent pl-3 text-sm text-muted">
      <Link href={`/${locale}${path}`} className="underline underline-offset-4 wrap-anywhere hover:text-ink">
        {stayName ? fill(text.openedStay, { name: stayName }) : text.openedResults}
      </Link>
    </p>
  );
}
