import { WarningIcon } from "@/components/ui/icons";

interface ChatWarningProps {
  message: string;
  retryLabel: string;
  onRetry: () => void;
}

/** Says why the chat can't be used right now. `ChatAnnouncer` reads it out. */
export function ChatWarning({ message, retryLabel, onRetry }: ChatWarningProps) {
  return (
    <div className="mx-3 mb-3 flex shrink-0 gap-3 rounded-xl border border-star bg-star/15 p-3">
      <span className="mt-0.5 shrink-0 text-star">
        <WarningIcon />
      </span>
      <div className="space-y-1">
        <p>{message}</p>
        <button type="button" onClick={onRetry} className="py-1 font-semibold text-star underline underline-offset-4 hover:text-ink">
          {retryLabel}
        </button>
      </div>
    </div>
  );
}
