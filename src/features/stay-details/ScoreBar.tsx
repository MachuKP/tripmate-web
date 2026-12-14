const MAX_SCORE = 5;

export function ScoreBar({ label, score }: { label: string; score: number }) {
  return (
    <div>
      <div className="flex justify-between">
        <dt className="text-muted">{label}</dt>
        <dd className="font-semibold tabular-nums">{score.toFixed(2)}</dd>
      </div>
      <div aria-hidden="true" className="mt-1.5 h-1.5 rounded-full bg-line">
        <div className="h-full rounded-full bg-star" style={{ width: `${(score / MAX_SCORE) * 100}%` }} />
      </div>
    </div>
  );
}
