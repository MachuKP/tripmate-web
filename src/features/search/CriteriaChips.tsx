export function CriteriaChips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line bg-surface px-3 py-1 text-sm">
          {item}
        </li>
      ))}
    </ul>
  );
}
