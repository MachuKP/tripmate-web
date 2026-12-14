import { usePathname, useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import { withCriteria, type SearchCriteria } from "@/lib/search-criteria";

/** Changes the search in the URL. Controls update at once while new stays load. */
export function useCriteria(current: SearchCriteria) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [criteria, setCriteria] = useOptimistic(current);

  function update(changes: Partial<SearchCriteria>) {
    const next = { ...criteria, ...changes };
    startTransition(() => {
      setCriteria(next);
      router.replace(withCriteria(pathname, next), { scroll: false });
    });
  }

  return { criteria, update, isPending };
}
