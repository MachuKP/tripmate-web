import { useEffect, useRef } from "react";
import type { StayText } from "@/features/stays/types";
import type { Area } from "@/lib/areas";
import { problemOf } from "@/lib/chat";
import type { Locale } from "@/lib/locales";
import { ChatAnnouncer } from "./ChatAnnouncer";
import { ChatHeader } from "./ChatHeader";
import { ChatInput } from "./ChatInput";
import { ChatWarning } from "./ChatWarning";
import { checkConnection, clear, retry, send, stop } from "./chatStore";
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
  const { messages, isOffline } = useChat();
  const input = useRef<HTMLTextAreaElement>(null);
  const last = messages.at(-1);
  const isAnswering = last?.role === "assistant" && last.status === "streaming";
  const isNew = messages.length === 0;
  const problem = isNew && isOffline ? "offline" : problemOf(messages);

  useEffect(() => {
    if (isOpen) input.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && isNew) void checkConnection();
  }, [isOpen, isNew]);

  function ask(question: string) {
    send(question, currentPage());
    input.current?.focus();
  }

  function startAgain() {
    clear();
    input.current?.focus();
  }

  function tryAgain() {
    if (isNew) void checkConnection();
    else retry();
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
      <ChatHeader text={text} canClear={!isNew && (!problem || problem === "failed")} onClear={startAgain} onClose={onClose} />
      {isNew ? (
        <Suggestions text={text} isAvailable={!problem} onPick={ask} />
      ) : (
        <MessageList locale={locale} text={text} stayText={stayText} areas={areas} messages={messages} isOpen={isOpen} />
      )}
      {problem && <ChatWarning message={text.ended[problem]} retryLabel={text.retry} onRetry={tryAgain} />}
      <ChatInput ref={input} text={text} isAnswering={isAnswering} isBlocked={problem !== undefined} onSend={ask} onStop={stop} />
      <ChatAnnouncer text={text} last={last} problem={problem} />
    </section>
  );
}
