import { useState } from "react";
import { toSearchParams, type SearchCriteria } from "@/lib/search-criteria";
import type { StayPage } from "@/lib/stays";

export type LoadStatus = "idle" | "loading" | "error";

/** Adds more stays to the first page, one page at a time. */
export function useStayPages(criteria: SearchCriteria, firstPage: StayPage) {
  const [stays, setStays] = useState(firstPage.stays);
  const [status, setStatus] = useState<LoadStatus>("idle");

  async function loadMore() {
    setStatus("loading");
    try {
      const params = toSearchParams(criteria);
      params.set("offset", String(stays.length));
      const response = await fetch(`/api/stays?${params}`);
      if (!response.ok) throw new Error(`Loading more stays failed: ${response.status}`);
      const page: StayPage = await response.json();
      setStays([...stays, ...page.stays]);
      setStatus("idle");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  return { stays, status, loadMore, hasMore: stays.length < firstPage.total };
}
