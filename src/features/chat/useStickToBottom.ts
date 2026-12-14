import { useLayoutEffect, useRef } from "react";
import type { ChatMessage } from "@/lib/chat";

/** How close to the bottom, in pixels, still counts as reading the newest message. */
const NEAR_BOTTOM = 60;

/** Keeps the newest text in view, unless the visitor has scrolled up to read. */
export function useStickToBottom(messages: ChatMessage[], isOpen: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const isAtBottom = useRef(true);
  const count = useRef(messages.length);

  useLayoutEffect(() => {
    // A new question always scrolls down.
    if (messages.length !== count.current) isAtBottom.current = true;
    count.current = messages.length;
    const list = ref.current;
    if (list && isOpen && isAtBottom.current) list.scrollTop = list.scrollHeight;
  }, [messages, isOpen]);

  function onScroll() {
    const list = ref.current;
    // A hidden list reports zero heights, which would look like the bottom.
    if (!list || list.clientHeight === 0) return;
    isAtBottom.current = list.scrollHeight - list.scrollTop - list.clientHeight < NEAR_BOTTOM;
  }

  return { ref, onScroll };
}
