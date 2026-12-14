import { useEffect, useEffectEvent, useRef } from "react";

/** Start loading about four cards early, so scrolling rarely has to wait. */
const LOAD_AHEAD = "800px";

/** An invisible marker that calls `onReach` when the user scrolls near it. */
export function LoadTrigger({ onReach }: { onReach: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const handleReach = useEffectEvent(onReach);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) handleReach();
      },
      { rootMargin: `0px 0px ${LOAD_AHEAD} 0px` },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} aria-hidden="true" />;
}
