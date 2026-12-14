import { useState, type KeyboardEvent, type Ref } from "react";
import { SendIcon, StopIcon } from "@/components/ui/icons";
import { MAX_MESSAGE_LENGTH } from "@/lib/chat";
import type { ChatText } from "./types";

interface ChatInputProps {
  ref: Ref<HTMLTextAreaElement>;
  text: ChatText;
  isAnswering: boolean;
  isBlocked: boolean;
  onSend: (message: string) => void;
  onStop: () => void;
}

/** Enter sends and Shift+Enter starts a new line. While answering, the button stops the AI. */
export function ChatInput({ ref, text, isAnswering, isBlocked, onSend, onStop }: ChatInputProps) {
  const [draft, setDraft] = useState("");
  const message = draft.trim();

  function submit() {
    if (!message || isAnswering || isBlocked) return;
    onSend(message);
    setDraft("");
  }

  function handleKeyDown(event: KeyboardEvent) {
    // While composing, Enter accepts a suggested word from the keyboard.
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    submit();
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
      className="shrink-0 border-t border-line p-3"
    >
      <div className={`flex items-end gap-2 rounded-xl border bg-canvas p-1.5 ${isBlocked ? "border-line opacity-60" : "border-control focus-within:border-accent"}`}>
        <textarea
          ref={ref}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          // Not `disabled`, which would drop keyboard focus and stop Escape closing the chat.
          readOnly={isBlocked}
          aria-disabled={isBlocked}
          rows={1}
          maxLength={MAX_MESSAGE_LENGTH}
          aria-label={text.inputLabel}
          placeholder={text.placeholder}
          className="field-sizing-content max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2.5 py-2 outline-none placeholder:text-muted read-only:cursor-not-allowed"
        />
        {isAnswering ? (
          <button key="stop" type="button" onClick={onStop} aria-label={text.stop} className={buttonClass}>
            <StopIcon />
          </button>
        ) : (
          <button key="send" type="submit" disabled={!message || isBlocked} aria-label={text.send} className={buttonClass}>
            <SendIcon />
          </button>
        )}
      </div>
      <p className="mt-2 text-center text-xs text-muted">{text.notice}</p>
    </form>
  );
}

const buttonClass =
  "grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-on-accent enabled:hover:bg-accent-strong disabled:bg-raised disabled:text-muted";
