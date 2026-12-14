import type { StayText } from "@/features/stays/types";
import type { Area } from "@/lib/areas";
import type { AnswerPart } from "@/lib/chat";
import type { Locale } from "@/lib/locales";
import { ChatStayCard } from "./ChatStayCard";
import { OpenedPage } from "./OpenedPage";
import type { ChatText } from "./types";

interface AnswerPartViewProps {
  locale: Locale;
  text: ChatText;
  stayText: StayText;
  areas: Area[];
  part: AnswerPart;
}

export function AnswerPartView({ locale, text, stayText, areas, part }: AnswerPartViewProps) {
  switch (part.type) {
    case "text":
      return <p className="wrap-anywhere whitespace-pre-line">{part.text.trim()}</p>;
    case "stays":
      return (
        <ul className="space-y-2">
          {part.stays.map((stay) => (
            <li key={stay.id}>
              <ChatStayCard
                locale={locale}
                text={stayText}
                stay={stay}
                area={areas.find((area) => area.id === stay.areaId)}
                href={`/${locale}/stays/${stay.id}${part.search && `?${part.search}`}`}
              />
            </li>
          ))}
        </ul>
      );
    case "opened":
      return <OpenedPage locale={locale} text={text} path={part.path} stayName={part.stayName} />;
  }
}
