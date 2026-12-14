import { CloseIcon } from "@/components/ui/icons";

interface PickedDateProps {
  label: string;
  /** The picked date, or nothing if it isn't picked yet. */
  value?: string;
  placeholder: string;
  changeLabel: string;
  /** Whether the next click on the calendar sets this date. */
  isNext: boolean;
  onClear: () => void;
}

export function PickedDate({ label, value, placeholder, changeLabel, isNext, onClear }: PickedDateProps) {
  return (
    <button
      type="button"
      // Not `disabled`: that would drop keyboard focus right after clearing.
      aria-disabled={!value}
      onClick={() => value && onClear()}
      className={`rounded-lg border px-3 py-2 text-left aria-disabled:cursor-default not-aria-disabled:hover:border-accent ${isNext ? "border-accent" : "border-line"}`}
    >
      <span className="flex items-center justify-between text-sm text-muted">
        {label}
        {value && <CloseIcon />}
      </span>
      <span className={value ? "font-semibold text-accent" : "text-ink"}>{value ?? placeholder}</span>
      {value && <span className="sr-only">{changeLabel}</span>}
    </button>
  );
}
