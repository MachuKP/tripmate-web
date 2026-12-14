import { answerText, type ChatMessage } from "@/lib/chat";
import type { ChatText } from "./types";

/** Reads out each answer once it is finished, not word by word. */
export function ChatAnnouncer({ text, last }: { text: ChatText; last?: ChatMessage }) {
  return (
    <p role="status" className="sr-only">
      {last?.role === "assistant" && describe(text, last)}
    </p>
  );
}

function describe(text: ChatText, answer: Extract<ChatMessage, { role: "assistant" }>): string {
  if (answer.status === "streaming") return text.thinking;
  return answer.status === "done" ? answerText(answer) : text.ended[answer.status];
}
