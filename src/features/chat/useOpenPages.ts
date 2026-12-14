import { useRouter } from "next/navigation";
import { useEffect } from "react";
import type { Locale } from "@/lib/locales";
import { onOpenPage, setOpen } from "./chatStore";

/** Below this width the chat covers the page, so it has to close to show a page it opened. */
const COVERS_PAGE = "(max-width: 639px)";

/** Lets the AI open pages, in the language the visitor is using now. */
export function useOpenPages(locale: Locale) {
  const router = useRouter();
  useEffect(
    () =>
      onOpenPage((path) => {
        router.push(`/${locale}${path}`);
        if (window.matchMedia(COVERS_PAGE).matches) setOpen(false);
      }),
    [router, locale],
  );
}
