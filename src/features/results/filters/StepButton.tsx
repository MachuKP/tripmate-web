interface StepButtonProps {
  symbol: string;
  label: string;
  isDisabled: boolean;
  onClick: () => void;
}

export function StepButton({ symbol, label, isDisabled, onClick }: StepButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={isDisabled}
      onClick={() => !isDisabled && onClick()}
      className="size-11 rounded-full border border-control text-xl hover:border-accent aria-disabled:opacity-40"
    >
      {symbol}
    </button>
  );
}
