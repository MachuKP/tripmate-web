import { createContext, use } from "react";
import { DayButton, type DayButtonProps } from "react-day-picker";

/** Short labels for the picked days, such as "In" and "Out". */
export const DayLabelsContext = createContext({ checkIn: "", checkOut: "" });

/** A day in the calendar, labelled when it is the check-in or check-out day. */
export function CalendarDay({ children, ...props }: DayButtonProps) {
  const labels = use(DayLabelsContext);
  const { checkIn, checkOut } = props.modifiers;
  const label = checkIn ? labels.checkIn : checkOut ? labels.checkOut : null;

  return (
    <DayButton {...props}>
      <span className="block leading-tight">{children}</span>
      {label && <span className="block text-xs leading-tight">{label}</span>}
    </DayButton>
  );
}
