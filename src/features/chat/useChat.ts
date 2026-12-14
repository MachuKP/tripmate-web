import { useSyncExternalStore } from "react";
import { getServerState, getState, subscribe } from "./chatStore";

/** The current chat, shared by every component that shows it. */
export function useChat() {
  return useSyncExternalStore(subscribe, getState, getServerState);
}
