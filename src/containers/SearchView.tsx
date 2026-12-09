"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import DetailSearch from "@/features/search/components/DetailSearch";
import SearchBar from "@/features/search/components/SearchBar";
import SearchResults from "@/features/search/components/SearchResults";
import {
  buildSearchUrl,
  parseSearchParams,
} from "@/features/search/utils/searchUrl";
import { SEARCH_PATH, saveLastSearchUrl } from "@/utils/common/lastSearchUrl";

export function SearchViewFallback() {
  return (
    <div className="mt-4 h-12 rounded-3xl bg-surface-muted md:max-w-120" />
  );
}

export default function SearchView() {
  const searchParams = useSearchParams();
  const params = parseSearchParams(searchParams);
  const currentSearchUrl = params.query ? buildSearchUrl(params) : SEARCH_PATH;

  useEffect(() => {
    saveLastSearchUrl(currentSearchUrl);
  }, [currentSearchUrl]);

  return (
    <>
      <div className="mt-4 flex items-center gap-4">
        <SearchBar initialQuery={params.target ? "" : params.query} />
        <DetailSearch
          currentTarget={params.target}
          currentQuery={params.query}
        />
      </div>
      <SearchResults params={params} />
    </>
  );
}
