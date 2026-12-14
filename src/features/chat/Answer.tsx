import { memo } from "react";
import type { StayText } from "@/features/stays/types";
import type { Area } from "@/lib/areas";
import type { AnswerMessage } from "@/lib/chat";
import type { Locale } from "@/lib/locales";
import { AnswerPartView } from "./AnswerPartView";
import { AnswerStatus } from "./AnswerStatus";
import type { ChatText } from "./types";

interface AnswerProps {
  locale: Locale;
  text: ChatText;
  stayText: StayText;
  areas: Area[];
  answer: AnswerMessage;
  isLast: boolean;
}

/** Memoised so that only the answer being written renders as its text arrives. */
export const Answer = memo(function Answer({ locale, text, stayText, areas, answer, isLast }: AnswerProps) {
  return (
    <div className="space-y-3">
      {answer.parts.map((part, index) => (
        // Parts are only ever added at the end.
        <AnswerPartView key={index} locale={locale} text={text} stayText={stayText} areas={areas} part={part} />
      ))}
      <AnswerStatus text={text} answer={answer} isLast={isLast} />
    </div>
  );
});
