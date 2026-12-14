import type { ChatText } from "./types";

interface SuggestionsProps {
  text: ChatText;
  onPick: (question: string) => void;
}

/** What a new chat shows: what it can do, and questions to start with. */
export function Suggestions({ text, onPick }: SuggestionsProps) {
  return (
    <div className="flex flex-1 flex-col justify-end gap-4 overflow-y-auto p-4">
      <p className="text-muted">{text.welcome}</p>
      <p className="text-sm text-muted">{text.hours}</p>
      <ul className="space-y-2">
        {text.suggestions.map((question) => (
          <li key={question}>
            <button
              type="button"
              onClick={() => onPick(question)}
              className="w-full rounded-xl border border-line px-4 py-3 text-left hover:border-accent hover:text-accent"
            >
              {question}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
