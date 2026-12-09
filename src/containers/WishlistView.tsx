"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import BookList from "@/features/book/components/BookList";
import BookListSkeleton from "@/features/book/components/BookListSkeleton";
import { BOOK_PAGE_SIZE } from "@/features/book/constants";
import { useWishlist } from "@/features/wishlist/hooks/useWishlist";
import { buildWishlistUrl } from "@/features/wishlist/utils/wishlistUrl";
import EmptyState from "@/shared/components/EmptyState";
import Pagination from "@/shared/components/Pagination";
import ResultHeader from "@/shared/components/ResultHeader";
import {
  clampPage,
  getTotalPages,
  paginate,
  parsePageParam,
} from "@/utils/common/pagination";
import { scrollToAndFocus } from "@/utils/common/scroll";

const RESULT_LABEL = "찜한 책";
const EMPTY_MESSAGE = "찜한 책이 없습니다.";

export function WishlistViewFallback() {
  return (
    <>
      <ResultHeader label={RESULT_LABEL} />
      <BookListSkeleton className="mt-6" />
    </>
  );
}

export default function WishlistView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const headerRef = useRef<HTMLHeadingElement>(null);
  const previousCountRef = useRef<number | null>(null);
  const { books, isHydrated } = useWishlist();

  const requestedPage = parsePageParam(searchParams.get("page"));
  const totalPages = getTotalPages(books.length, BOOK_PAGE_SIZE);
  const currentPage = clampPage(requestedPage, totalPages);

  useEffect(() => {
    if (!isHydrated || currentPage === requestedPage) return;
    router.replace(buildWishlistUrl(currentPage), { scroll: false });
  }, [isHydrated, currentPage, requestedPage, router]);

  useEffect(() => {
    if (!isHydrated) return;
    const previousCount = previousCountRef.current;
    previousCountRef.current = books.length;

    const isRemoved = previousCount !== null && books.length < previousCount;
    if (isRemoved && document.activeElement === document.body) {
      headerRef.current?.focus();
    }
  }, [isHydrated, books.length]);

  if (!isHydrated) return <WishlistViewFallback />;

  if (books.length === 0) {
    return (
      <>
        <ResultHeader ref={headerRef} label={RESULT_LABEL} count={0} />
        <EmptyState message={EMPTY_MESSAGE} />
      </>
    );
  }

  return (
    <>
      <ResultHeader ref={headerRef} label={RESULT_LABEL} count={books.length} />
      <BookList
        key={currentPage}
        books={paginate(books, currentPage, BOOK_PAGE_SIZE)}
        className="mt-6"
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        getHref={buildWishlistUrl}
        onNavigate={() => scrollToAndFocus(headerRef.current)}
        className="mt-8"
      />
    </>
  );
}
