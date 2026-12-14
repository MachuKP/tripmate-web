import { LoadTrigger } from "@/components/ui/LoadTrigger";
import type { Dictionary } from "@/dictionaries";
import { StayCardSkeleton } from "@/features/stays/StayCardSkeleton";
import type { LoadStatus } from "./useStayPages";

interface StayListEndProps {
  text: Dictionary["results"];
  status: LoadStatus;
  onLoadMore: () => void;
}

/** The end of an unfinished list: loads more on scroll, or offers a retry if that fails. */
export function StayListEnd({ text, status, onLoadMore }: StayListEndProps) {
  switch (status) {
    // Shown again after each page, so a tall screen keeps loading until it is full.
    case "idle":
      return <LoadTrigger onReach={onLoadMore} />;
    case "loading":
      return (
        <div aria-hidden="true" className="mt-4">
          <StayCardSkeleton />
        </div>
      );
    case "error":
      return (
        <div role="alert" className="mt-6 text-center">
          <p>{text.loadMoreError}</p>
          <button
            type="button"
            onClick={onLoadMore}
            className="mt-3 min-h-11 rounded-xl border border-control px-5 font-medium hover:border-accent"
          >
            {text.retry}
          </button>
        </div>
      );
  }
}
