import { answerText, type ChatMessage, type ChatProblem } from "@/lib/chat";
import type { ChatText } from "./types";

interface ChatAnnouncerProps {
  text: ChatText;
  last?: ChatMessage;
  problem?: ChatProblem;
}

/** Reads out each answer once it is finished, not word by word. */
export function ChatAnnouncer({ text, last, problem }: ChatAnnouncerProps) {
  return (
    <p role="status" className="sr-only">
      {problem ? text.ended[problem] : last?.role === "assistant" && describe(text, last)}
    </p>
  );
}

function describe(text: ChatText, answer: Extract<ChatMessage, { role: "assistant" }>): string {
  if (answer.status === "streaming") return text.thinking;
  return answer.status === "done" ? answerText(answer) : text.ended[answer.status];
}
