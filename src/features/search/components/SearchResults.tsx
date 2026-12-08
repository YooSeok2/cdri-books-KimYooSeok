"use client";

import BookList from "@/features/book/components/BookList";
import BookListSkeleton from "@/features/book/components/BookListSkeleton";
import { useBookSearch } from "@/features/book/service/useBookService";
import type { BookSearchParams } from "@/features/book/types";
import { ApiError } from "@/lib/http";
import EmptyState from "@/shared/components/EmptyState";
import ErrorState from "@/shared/components/ErrorState";
import ResultHeader from "@/shared/components/ResultHeader";
import { cn } from "@/utils/common/cn";

const RESULT_LABEL = "도서 검색 결과";
const EMPTY_MESSAGE = "검색된 결과가 없습니다.";

type SearchResultsProps = {
  params: BookSearchParams;
};

export default function SearchResults({ params }: SearchResultsProps) {
  const { data, error, isPending, isPlaceholderData, refetch } =
    useBookSearch(params);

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
      <ResultHeader label={RESULT_LABEL} count={data.meta.totalCount} />
      {data.books.length === 0 ? (
        <EmptyState message={EMPTY_MESSAGE} />
      ) : (
        <BookList
          key={`${params.query}|${params.target ?? ""}|${params.page}`}
          books={data.books}
          aria-busy={isPlaceholderData}
          className={cn(
            "mt-6 transition-opacity",
            isPlaceholderData && "opacity-50",
          )}
        />
      )}
    </>
  );
}
