import { useState, type KeyboardEvent } from "react";

interface ComboboxConfig {
  optionCount: number;
  /** Whether the first option is a sensible default to highlight. */
  highlightFirst: boolean;
  onSelect: (index: number) => void;
}

/** Open state and keyboard control for an editable list, per the ARIA combobox pattern. */
export function useCombobox({ optionCount, highlightFirst, onSelect }: ComboboxConfig) {
  const [isOpen, setIsOpen] = useState(false);
  const [movedTo, setMovedTo] = useState<number | null>(null);
  const activeIndex = movedTo ?? (highlightFirst ? 0 : -1);

  function open() {
    setIsOpen(true);
    setMovedTo(null);
  }

  function close() {
    setIsOpen(false);
    setMovedTo(null);
  }

  function select(index: number) {
    onSelect(index);
    close();
  }

  function move(step: 1 | -1) {
    if (!isOpen) return open();
    const start = activeIndex === -1 && step === -1 ? 0 : activeIndex;
    setMovedTo((start + step + optionCount) % optionCount);
  }

  function handleKeyDown(event: KeyboardEvent) {
    // Enter and arrows belong to the input method while composing text.
    if (event.nativeEvent.isComposing) return;

    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp":
        event.preventDefault();
        move(event.key === "ArrowDown" ? 1 : -1);
        break;
      case "Enter":
        if (!isOpen) return;
        event.preventDefault();
        if (activeIndex >= 0) select(activeIndex);
        break;
      case "Escape":
        close();
        break;
    }
  }

  return { isOpen, activeIndex, open, close, select, handleKeyDown };
}
