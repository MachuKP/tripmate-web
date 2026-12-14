import type { ClassNames } from "react-day-picker";

const navButton = "grid size-11 place-items-center rounded-lg hover:bg-line aria-disabled:opacity-30";

const pickedDay = "bg-accent font-semibold text-on-accent";

/** Round the outer corners only, so both days join the nights between them. */
export const pickedDayClassNames = {
  checkIn: `rounded-l-lg ${pickedDay}`,
  checkOut: `rounded-r-lg ${pickedDay}`,
  onlyPicked: "rounded-lg!",
};

/** Tailwind classes for react-day-picker's elements. */
export const calendarClassNames: Partial<ClassNames> = {
  months: "relative",
  nav: "absolute inset-x-0 top-0 flex justify-between",
  button_previous: navButton,
  button_next: navButton,
  month_caption: "flex h-11 items-center justify-center font-medium",
  month_grid: "mt-2 w-full table-fixed border-collapse",
  weekday: "h-9 text-sm font-normal text-muted",
  day: "p-0 text-center",
  day_button: "h-11 w-full rounded-lg tabular-nums not-in-data-selected:enabled:hover:bg-line",
  today: "font-semibold not-data-selected:text-accent",
  disabled: "text-muted opacity-40",
  // Days of the next month are blank; hide their highlight too.
  hidden: "invisible",
  range_middle: "bg-accent-soft",
};
