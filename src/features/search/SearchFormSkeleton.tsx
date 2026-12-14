/** Holds the form's space while it loads, so the page doesn't jump. */
export function SearchFormSkeleton({ label }: { label: string }) {
  return (
    <div aria-busy="true" className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <p className="mb-2 font-medium">{label}</p>
      <div className="h-16 rounded-xl border border-control bg-canvas" />
    </div>
  );
}
