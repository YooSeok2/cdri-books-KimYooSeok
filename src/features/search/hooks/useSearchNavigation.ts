import { useRouter } from "next/navigation";
import type { SearchTarget } from "@/features/book/types";
import { useSearchHistory } from "@/features/search/hooks/useSearchHistory";
import { buildSearchUrl } from "@/features/search/utils/searchUrl";

export function useSearchNavigation() {
  const router = useRouter();
  const { addKeyword } = useSearchHistory();

  const runSearch = (rawQuery: string, target?: SearchTarget) => {
    const query = rawQuery.trim();
    if (!query) return false;

    addKeyword(query);
    router.push(buildSearchUrl({ query, target }));
    return true;
  };

  return { runSearch };
}
