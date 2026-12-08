"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import BookList from "@/features/book/components/BookList";
import BookListSkeleton from "@/features/book/components/BookListSkeleton";
import { BOOK_PAGE_SIZE, MAX_BOOK_PAGE } from "@/features/book/constants";
import { useBookSearch } from "@/features/book/service/useBookService";
import type { BookSearchParams } from "@/features/book/types";
import { buildSearchUrl } from "@/features/search/utils/searchUrl";
import { ApiError } from "@/lib/http";
import EmptyState from "@/shared/components/EmptyState";
import ErrorState from "@/shared/components/ErrorState";
import Pagination from "@/shared/components/Pagination";
import ResultHeader from "@/shared/components/ResultHeader";
import { cn } from "@/utils/common/cn";
import { clampPage, getTotalPages } from "@/utils/common/pagination";
import { scrollToAndFocus } from "@/utils/common/scroll";

const RESULT_LABEL = "도서 검색 결과";
const EMPTY_MESSAGE = "검색된 결과가 없습니다.";

type SearchResultsProps = {
  params: BookSearchParams;
};

export default function SearchResults({ params }: SearchResultsProps) {
  const router = useRouter();
  const headerRef = useRef<HTMLHeadingElement>(null);
  const { data, error, isPending, isPlaceholderData, refetch } =
    useBookSearch(params);

  const totalPages = data
    ? getTotalPages(data.meta.pageableCount, BOOK_PAGE_SIZE, MAX_BOOK_PAGE)
    : 0;
  const correctedPage =
    data && !isPlaceholderData ? clampPage(params.page, totalPages) : null;

  useEffect(() => {
    if (correctedPage === null || correctedPage === params.page) return;
    router.replace(buildSearchUrl({ ...params, page: correctedPage }), {
      scroll: false,
    });
  }, [correctedPage, params, router]);

  const getPageHref = (page: number) => buildSearchUrl({ ...params, page });

  if (!params.query) {
    return (
      <>
        <ResultHeader label={RESULT_LABEL} count={0} />
        <EmptyState message={EMPTY_MESSAGE} />
      </>
    );
  }

  if (error) {
    return (
      <ErrorState
        message={error instanceof ApiError ? error.message : undefined}
        onRetry={() => refetch()}
      />
    );
  }

  if (isPending) {
    return (
      <>
        <ResultHeader label={RESULT_LABEL} />
        <BookListSkeleton className="mt-6" />
      </>
    );
  }

  return (
    <>
      <ResultHeader
        ref={headerRef}
        label={RESULT_LABEL}
        count={data.meta.totalCount}
      />
      {data.books.length === 0 ? (
        <EmptyState message={EMPTY_MESSAGE} />
      ) : (
        <>
          <BookList
            key={`${params.query}|${params.target ?? ""}|${params.page}`}
            books={data.books}
            aria-busy={isPlaceholderData}
            className={cn(
              "mt-6 transition-opacity",
              isPlaceholderData && "opacity-50",
            )}
          />
          <Pagination
            currentPage={params.page}
            totalPages={totalPages}
            getHref={getPageHref}
            onNavigate={() => scrollToAndFocus(headerRef.current)}
            disabled={isPlaceholderData}
            className="mt-8"
          />
        </>
      )}
    </>
  );
}
