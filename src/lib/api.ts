import "server-only";
import { cacheLife } from "next/cache";
import type { Area } from "./areas";
import { toSearchParams, type SearchCriteria } from "./search-criteria";
import type { StayDetails, StayPage } from "./stays";

/** Everything the search form needs to offer only valid choices. */
export interface SearchOptions {
  areas: Area[];
  totalStays: number;
  /** First and last day we know availability for, as `YYYY-MM-DD`. */
  availability: { start: string; end: string };
}

const API_URL = process.env.API_URL ?? "http://localhost:8080";

export async function getSearchOptions(): Promise<SearchOptions> {
  "use cache";
  cacheLife("hours");
  return getJson("/api/search-options");
}

export async function searchStays(criteria: SearchCriteria): Promise<StayPage> {
  return getJson(`/api/stays?${toSearchParams(criteria)}`);
}

/** Returns `null` when there is no stay with this id. */
export async function getStay(id: string, { dates }: SearchCriteria): Promise<StayDetails | null> {
  const response = await fetch(`${API_URL}/api/stays/${encodeURIComponent(id)}?${toSearchParams({ dates })}`);
  if (response.status === 404) return null;
  return readJson(response);
}

async function getJson<T>(path: string): Promise<T> {
  return readJson(await fetch(`${API_URL}${path}`));
}

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) throw new Error(`API request failed: ${response.status} ${response.url}`);
  return response.json();
}

/** Runs a request, returning `undefined` if the API is down so the page can say so. */
export async function orUndefined<T>(request: Promise<T>): Promise<T | undefined> {
  try {
    return await request;
  } catch (error) {
    console.error(error);
    return undefined;
  }
}
