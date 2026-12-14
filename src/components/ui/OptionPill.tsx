interface OptionPillProps {
  type: "radio" | "checkbox";
  name: string;
  label: string;
  isChecked: boolean;
  onChange: () => void;
}

/** A radio button or checkbox with a large click area. */
export function OptionPill({ type, name, label, isChecked, onChange }: OptionPillProps) {
  return (
    <label className="flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border border-control px-3 hover:border-accent has-checked:border-accent has-checked:bg-accent-soft has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
      <input type={type} name={name} checked={isChecked} onChange={onChange} className="size-4 accent-accent outline-none" />
      {label}
    </label>
  );
}
