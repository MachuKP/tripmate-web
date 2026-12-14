import type { StayText } from "@/features/stays/types";
import type { Area } from "@/lib/areas";
import type { ChatMessage } from "@/lib/chat";
import type { Locale } from "@/lib/locales";
import { Answer } from "./Answer";
import type { ChatText } from "./types";
import { useStickToBottom } from "./useStickToBottom";

interface MessageListProps {
  locale: Locale;
  text: ChatText;
  stayText: StayText;
  areas: Area[];
  messages: ChatMessage[];
  isOpen: boolean;
}

export function MessageList({ locale, text, stayText, areas, messages, isOpen }: MessageListProps) {
  const { ref, onScroll } = useStickToBottom(messages, isOpen);
  return (
    <div
      ref={ref}
      onScroll={onScroll}
      // Lets keyboard users scroll.
      tabIndex={0}
      role="region"
      aria-label={text.messages}
      className="flex-1 space-y-5 overflow-y-auto overscroll-contain p-4 -outline-offset-2"
    >
      {messages.map((message, index) =>
        message.role === "user" ? (
          <p
            key={message.id}
            className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-accent-soft px-4 py-2.5 wrap-anywhere whitespace-pre-line"
          >
            {message.text}
          </p>
        ) : (
          <Answer
            key={message.id}
            locale={locale}
            text={text}
            stayText={stayText}
            areas={areas}
            answer={message}
            isLast={index === messages.length - 1}
          />
        ),
      )}
    </div>
  );
}
