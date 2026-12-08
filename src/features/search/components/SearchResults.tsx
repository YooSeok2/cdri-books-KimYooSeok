"use client";

import { useBookSearch } from "@/features/book/service/useBookService";
import type { BookSearchParams } from "@/features/book/types";
import { ApiError } from "@/lib/http";
import EmptyState from "@/shared/components/EmptyState";
import ErrorState from "@/shared/components/ErrorState";
import ResultHeader from "@/shared/components/ResultHeader";
import Skeleton from "@/shared/components/Skeleton";
import { cn } from "@/utils/common/cn";

const RESULT_LABEL = "도서 검색 결과";
const EMPTY_MESSAGE = "검색된 결과가 없습니다.";
const SKELETON_COUNT = 5;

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
        <ul aria-busy className="mt-6 flex flex-col gap-4">
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <li key={index}>
              <Skeleton className="h-24" />
            </li>
          ))}
        </ul>
      </>
    );
  }

  return (
    <>
      <ResultHeader label={RESULT_LABEL} count={data.meta.totalCount} />
      {data.books.length === 0 ? (
        <EmptyState message={EMPTY_MESSAGE} />
      ) : (
        <ul
          aria-busy={isPlaceholderData}
          className={cn(
            "mt-6 divide-y divide-line transition-opacity",
            isPlaceholderData && "opacity-50",
          )}
        >
          {data.books.map((book) => (
            <li key={book.id} className="py-4 text-title-3">
              {book.title}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
