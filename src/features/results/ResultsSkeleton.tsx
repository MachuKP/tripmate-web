import { StayCardSkeleton } from "@/features/stays/StayCardSkeleton";

export function ResultsSkeleton({ label }: { label: string }) {
  return (
    <div aria-busy="true" className="space-y-4">
      <p className="text-3xl font-semibold text-muted">{label}</p>
      <div className="h-24" />
      <StayCardSkeleton />
      <StayCardSkeleton />
      <StayCardSkeleton />
    </div>
  );
}
