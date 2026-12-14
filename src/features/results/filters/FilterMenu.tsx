import { useEffect, useId, useRef, useState, type ReactNode } from "react";

interface FilterMenuProps {
  label: string;
  /** Whether this filter is narrowing the results. */
  isActive: boolean;
  children: ReactNode;
}

/** A button that opens a small panel. It closes on Escape or a click elsewhere. */
export function FilterMenu({ label, isActive, children }: FilterMenuProps) {
  const panelId = useId();
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const closeIfOutside = (event: Event) => {
      if (event.target instanceof Node && !ref.current?.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener("pointerdown", closeIfOutside);
    document.addEventListener("focusin", closeIfOutside);
    return () => {
      document.removeEventListener("pointerdown", closeIfOutside);
      document.removeEventListener("focusin", closeIfOutside);
    };
  }, [isOpen]);

  return (
    <div
      ref={ref}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        setIsOpen(false);
        buttonRef.current?.focus();
      }}
      // On phones the panel spans the whole filter bar instead of its button.
      className="sm:relative"
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className={`min-h-11 rounded-full border px-4 hover:border-accent ${isActive ? "border-accent bg-accent-soft" : "border-control"}`}
      >
        {label}
      </button>
      <div id={panelId}>
        {isOpen && (
          <div className="absolute inset-x-0 top-full z-10 mt-2 animate-reveal space-y-5 rounded-2xl border border-line bg-raised p-5 shadow-2xl shadow-black/50 sm:right-auto sm:w-96">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
