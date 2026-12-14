"use client";

import { useEffect, useRef } from "react";
import { ChatIcon } from "@/components/ui/icons";
import type { StayText } from "@/features/stays/types";
import type { Area } from "@/lib/areas";
import type { Locale } from "@/lib/locales";
import { ChatPanel } from "./ChatPanel";
import { setOpen } from "./chatStore";
import type { ChatText } from "./types";
import { useChat } from "./useChat";
import { useOpenPages } from "./useOpenPages";

interface ChatBoxProps {
  locale: Locale;
  text: ChatText;
  stayText: StayText;
  areas: Area[];
}

/** A button in the corner that opens the chat. It stays there as the visitor changes pages. */
export function ChatBox({ locale, text, stayText, areas }: ChatBoxProps) {
  const { isOpen } = useChat();
  const button = useRef<HTMLButtonElement>(null);
  const wasClosedHere = useRef(false);
  useOpenPages(locale);

  useEffect(() => {
    if (!isOpen && wasClosedHere.current) button.current?.focus();
    wasClosedHere.current = false;
  }, [isOpen]);

  function close() {
    wasClosedHere.current = true;
    setOpen(false);
  }

  return (
    <>
      <button
        ref={button}
        type="button"
        hidden={isOpen}
        onClick={() => setOpen(true)}
        aria-label={text.open}
        className="fixed right-5 bottom-5 z-30 grid size-14 place-items-center rounded-full bg-accent text-on-accent shadow-lg shadow-black/40 hover:bg-accent-strong"
      >
        <ChatIcon />
      </button>
      <ChatPanel locale={locale} text={text} stayText={stayText} areas={areas} isOpen={isOpen} onClose={close} />
    </>
  );
}
