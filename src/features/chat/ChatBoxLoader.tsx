import type { Dictionary } from "@/dictionaries";
import { getSearchOptions, orUndefined } from "@/lib/api";
import type { Locale } from "@/lib/locales";
import { ChatBox } from "./ChatBox";

/** Loads the area names for the chat's stay cards. The chat still works without them. */
export async function ChatBoxLoader({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const options = await orUndefined(getSearchOptions());
  return <ChatBox locale={locale} text={dictionary.chat} stayText={dictionary.stay} areas={options?.areas ?? []} />;
}
