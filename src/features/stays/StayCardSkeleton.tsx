/** Holds a card's space while stays load. */
export function StayCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface sm:h-48 sm:flex-row">
      <div className="aspect-[2/1] bg-raised sm:aspect-auto sm:w-64" />
      <div className="flex-1 space-y-4 p-5">
        <div className="h-5 w-3/4 rounded bg-raised" />
        <div className="h-7 w-1/2 rounded bg-raised" />
        <div className="h-4 w-2/3 rounded bg-raised" />
      </div>
    </div>
  );
}
