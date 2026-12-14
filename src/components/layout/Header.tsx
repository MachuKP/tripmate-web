import Link from "next/link";
import { Suspense } from "react";
import type { Dictionary } from "@/dictionaries";
import type { Locale } from "@/lib/locales";
import { LanguageSwitch } from "./LanguageSwitch";

interface HeaderProps {
  locale: Locale;
  text: Dictionary["header"];
}

export function Header({ locale, text }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-canvas">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
        <Link href={`/${locale}`} aria-label={text.home} className="text-xl font-semibold tracking-tight">
          trip<span className="text-accent">mate</span>
        </Link>
        {/* Keeps the current search, which is only known per request. */}
        <Suspense>
          <LanguageSwitch locale={locale} label={text.language} />
        </Suspense>
      </div>
    </header>
  );
}
