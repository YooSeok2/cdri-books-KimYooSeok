"use client";

import { useEffect, useId, useRef, useState } from "react";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg";
import BookPrice from "@/features/book/components/BookPrice";
import BookThumbnail from "@/features/book/components/BookThumbnail";
import PurchaseLink from "@/features/book/components/PurchaseLink";
import WishButton from "@/features/book/components/WishButton";
import type { Book } from "@/features/book/types";
import Button from "@/shared/components/Button";
import { cn } from "@/utils/common/cn";

type BookListItemProps = {
  book: Book;
};

export default function BookListItem({ book }: BookListItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const shouldFocusToggle = useRef(false);
  const contentId = useId();
  const authors = book.authors.join(", ");

  useEffect(() => {
    if (!shouldFocusToggle.current) return;
    shouldFocusToggle.current = false;
    toggleRef.current?.focus();
  }, [isExpanded]);

  const toggle = () => {
    shouldFocusToggle.current = true;
    setIsExpanded((expanded) => !expanded);
  };

  const toggleButton = (
    <Button
      ref={toggleRef}
      variant="secondary"
      aria-expanded={isExpanded}
      aria-controls={contentId}
      aria-label={`${book.title} 상세보기`}
      onClick={toggle}
      className={cn(
        "flex-1 md:w-28.75 md:flex-none",
        isExpanded && "absolute top-6 right-0 flex-none md:static",
      )}
    >
      상세보기
      <ChevronDownIcon
        aria-hidden
        className={cn("size-5", isExpanded && "rotate-180")}
      />
    </Button>
  );

  return (
    <li className="relative border-b border-line">
      <div id={contentId}>
        {isExpanded ? (
          <div className="flex animate-fade-in flex-col gap-5 pt-18 pb-6 md:flex-row md:gap-0 md:pt-6">
            <BookThumbnail
              src={book.thumbnail}
              variant="expanded"
              className="self-center md:self-start"
            >
              <WishButton book={book} variant="expanded" />
            </BookThumbnail>
            <div className="min-w-0 flex-1 md:ml-8">
              <div className="md:flex md:items-baseline md:gap-4">
                <h3 className="text-title-2 text-fg-primary">{book.title}</h3>
                {authors && (
                  <p className="mt-1 text-body-2 text-fg-tertiary md:mt-0">
                    {authors}
                  </p>
                )}
              </div>
              <p className="mt-4 text-body-2 font-bold text-fg-primary">
                책 소개
              </p>
              <p className="mt-3 text-body-3 whitespace-pre-line text-fg-secondary md:max-w-90">
                {book.contents}
              </p>
            </div>
            <div className="flex flex-col gap-7 md:w-60 md:shrink-0 md:items-end md:justify-between">
              {toggleButton}
              <div className="flex flex-col gap-7 md:items-end">
                <BookPrice book={book} variant="expanded" />
                <PurchaseLink book={book} className="h-12 w-full md:h-11" />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4 md:h-25 md:flex-nowrap md:gap-0">
            <BookThumbnail src={book.thumbnail} variant="collapsed">
              <WishButton book={book} variant="collapsed" />
            </BookThumbnail>
            <div className="min-w-0 flex-1 md:ml-8">
              <h3 className="line-clamp-2 text-title-3 text-fg-primary md:line-clamp-1">
                {book.title}
              </h3>
              {authors && (
                <p className="mt-1 truncate text-body-2 text-fg-tertiary">
                  {authors}
                </p>
              )}
              <BookPrice
                book={book}
                variant="collapsed"
                className="mt-2 block md:hidden"
              />
            </div>
            <BookPrice
              book={book}
              variant="collapsed"
              className="hidden md:mr-10 md:ml-6 md:block"
            />
            <div className="flex w-full gap-2 md:w-auto">
              <PurchaseLink
                book={book}
                className="flex-1 md:w-28.75 md:flex-none"
              />
              {toggleButton}
            </div>
          </div>
        )}
      </div>
    </li>
  );
}
