import type { Dictionary } from "@/dictionaries";

/** The parts of the dictionary the results page needs in the browser. */
export type ResultsPageText = Pick<Dictionary, "search" | "results" | "stay">;
