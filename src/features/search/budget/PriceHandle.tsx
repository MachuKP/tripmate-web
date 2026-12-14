import { LAST_STOP } from "@/lib/price-range";

interface PriceHandleProps {
  label: string;
  stop: number;
  /** The price at this stop, for screen readers. */
  description: string;
  onChange: (stop: number) => void;
}

/** One handle: a native range input, so keyboard and touch work as users expect. */
export function PriceHandle({ label, stop, description, onChange }: PriceHandleProps) {
  return (
    <input
      type="range"
      min={0}
      max={LAST_STOP}
      step={1}
      value={stop}
      aria-label={label}
      aria-valuetext={description}
      onChange={(event) => onChange(Number(event.target.value))}
      className="slider-handle absolute inset-0 w-full"
    />
  );
}
