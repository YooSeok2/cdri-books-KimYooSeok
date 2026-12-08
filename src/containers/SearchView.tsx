"use client";

import { useSearchParams } from "next/navigation";
import SearchBar from "@/features/search/components/SearchBar";
import SearchResults from "@/features/search/components/SearchResults";
import { parseSearchParams } from "@/features/search/utils/searchUrl";

export function SearchViewFallback() {
  return (
    <div className="mt-4 h-12 rounded-3xl bg-surface-muted md:max-w-120" />
  );
}

export default function SearchView() {
  const searchParams = useSearchParams();
  const params = parseSearchParams(searchParams);

  return (
    <>
      <div className="mt-4 flex items-center gap-4">
        <SearchBar initialQuery={params.target ? "" : params.query} />
      </div>
      <SearchResults params={params} />
    </>
  );
}
