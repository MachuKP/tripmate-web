import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/locales";

/** Sends URLs without a language, such as `/`, to the visitor's language. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isLocale(pathname.split("/")[1])) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

function preferredLocale(request: NextRequest): Locale {
  const languages = request.headers.get("accept-language")?.split(",") ?? [];
  return languages.map((language) => language.trim().slice(0, 2)).find(isLocale) ?? DEFAULT_LOCALE;
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
