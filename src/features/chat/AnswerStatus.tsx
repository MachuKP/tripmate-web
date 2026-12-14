import { problemOf, type AnswerMessage } from "@/lib/chat";
import { retry } from "./chatStore";
import type { ChatText } from "./types";

interface AnswerStatusProps {
  text: ChatText;
  answer: AnswerMessage;
  isLast: boolean;
}

/** What the AI is doing, or why its answer ended early. */
export function AnswerStatus({ text, answer, isLast }: AnswerStatusProps) {
  if (answer.status === "done") return null;
  if (answer.status === "streaming") {
    // Once text is arriving, it speaks for itself.
    if (answer.parts.at(-1)?.type === "text" && !answer.tool) return null;
    const isSearching = answer.tool === "search_stays" || answer.tool === "open_results";
    return <p className="animate-pulse text-muted motion-reduce:animate-none">{isSearching ? text.searching : text.thinking}</p>;
  }
  // `ChatWarning` shows it instead.
  if (isLast && problemOf([answer])) return null;
  return (
    <p className="text-sm text-muted">
      {text.ended[answer.status]}{" "}
      {isLast && answer.status !== "refused" && (
        <button type="button" onClick={retry} className="text-accent underline underline-offset-4 hover:text-accent-strong">
          {text.retry}
        </button>
      )}
    </p>
  );
}
