import { CloseIcon } from "@/components/ui/icons";
import type { ChatText } from "./types";

interface ChatHeaderProps {
  text: ChatText;
  canClear: boolean;
  onClear: () => void;
  onClose: () => void;
}

export function ChatHeader({ text, canClear, onClear, onClose }: ChatHeaderProps) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-line pr-2 pl-4">
      <h2 className="flex-1 font-semibold">{text.title}</h2>
      {canClear && (
        <button type="button" onClick={onClear} className="rounded-lg px-3 py-2 text-sm text-muted hover:text-ink">
          {text.clear}
        </button>
      )}
      <button
        type="button"
        onClick={onClose}
        aria-label={text.close}
        className="grid size-10 place-items-center rounded-lg text-muted hover:text-ink"
      >
        <CloseIcon />
      </button>
    </header>
  );
}
