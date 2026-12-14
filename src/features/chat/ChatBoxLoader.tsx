import { connection } from "next/server";
import type { Dictionary } from "@/dictionaries";
import { getSearchOptions, orUndefined } from "@/lib/api";
import type { Locale } from "@/lib/locales";
import { ChatBox } from "./ChatBox";

/** Loads the area names for the chat's stay cards. The chat still works without them. */
export async function ChatBoxLoader({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  // Load per request. A build with the API down would otherwise save the failure for every page.
  await connection();
  const options = await orUndefined(getSearchOptions());
  return <ChatBox locale={locale} text={dictionary.chat} stayText={dictionary.stay} areas={options?.areas ?? []} />;
}
