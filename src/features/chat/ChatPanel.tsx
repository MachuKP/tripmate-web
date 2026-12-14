import { useEffect, useRef } from "react";
import type { StayText } from "@/features/stays/types";
import type { Area } from "@/lib/areas";
import type { Locale } from "@/lib/locales";
import { ChatAnnouncer } from "./ChatAnnouncer";
import { ChatHeader } from "./ChatHeader";
import { ChatInput } from "./ChatInput";
import { clear, send, stop } from "./chatStore";
import { currentPage } from "./currentPage";
import { MessageList } from "./MessageList";
import { Suggestions } from "./Suggestions";
import type { ChatText } from "./types";
import { useChat } from "./useChat";

interface ChatPanelProps {
  locale: Locale;
  text: ChatText;
  stayText: StayText;
  areas: Area[];
  isOpen: boolean;
  onClose: () => void;
}

/** Hidden rather than removed when closed, so a half-written message isn't lost. */
export function ChatPanel({ locale, text, stayText, areas, isOpen, onClose }: ChatPanelProps) {
  const { messages } = useChat();
  const input = useRef<HTMLTextAreaElement>(null);
  const last = messages.at(-1);
  const isAnswering = last?.role === "assistant" && last.status === "streaming";

  useEffect(() => {
    if (isOpen) input.current?.focus();
  }, [isOpen]);

  function ask(question: string) {
    send(question, currentPage());
    input.current?.focus();
  }

  function startAgain() {
    clear();
    input.current?.focus();
  }

  return (
    <section
      data-chat-panel
      role="dialog"
      aria-label={text.title}
      hidden={!isOpen}
      onKeyDown={(event) => {
        if (event.key === "Escape" && !event.nativeEvent.isComposing) onClose();
      }}
      className="fixed inset-0 z-30 flex animate-reveal flex-col bg-surface sm:inset-auto sm:right-5 sm:bottom-5 sm:h-[min(42rem,100dvh-6.5rem)] sm:w-96 sm:overflow-hidden sm:rounded-2xl sm:border sm:border-line sm:shadow-2xl sm:shadow-black/50"
    >
      <ChatHeader text={text} canClear={messages.length > 0} onClear={startAgain} onClose={onClose} />
      {messages.length === 0 ? (
        <Suggestions text={text} onPick={ask} />
      ) : (
        <MessageList locale={locale} text={text} stayText={stayText} areas={areas} messages={messages} isOpen={isOpen} />
      )}
      <ChatInput ref={input} text={text} isAnswering={isAnswering} onSend={ask} onStop={stop} />
      <ChatAnnouncer text={text} last={last} />
    </section>
  );
}
