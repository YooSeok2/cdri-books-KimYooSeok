import type { Metadata } from "next";
import { Suspense } from "react";
import SearchView, { SearchViewFallback } from "@/containers/SearchView";
import Txt from "@/shared/components/Txt";

export const metadata: Metadata = {
  title: "도서 검색",
};

export default function SearchPage() {
  return (
    <>
      <Txt as="h1" typography="title-1">
        도서 검색
      </Txt>
      <Suspense fallback={<SearchViewFallback />}>
        <SearchView />
      </Suspense>
    </>
  );
}
