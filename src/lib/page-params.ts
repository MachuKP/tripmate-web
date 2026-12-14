import { parseSearchParams, type SearchCriteria } from "./search-criteria";

export type PageSearchParams = Promise<Record<string, string | string[] | undefined>>;

/** Reads search criteria from a page's `searchParams`. */
export async function readCriteria(searchParams: PageSearchParams): Promise<SearchCriteria> {
  const single = Object.entries(await searchParams).flatMap(([name, value]) =>
    typeof value === "string" ? [[name, value]] : [],
  );
  return parseSearchParams(new URLSearchParams(single));
}
