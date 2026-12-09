"use client";

import Link from "next/link";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg";
import { cn } from "@/utils/common/cn";
import { ELLIPSIS, getPageItems } from "@/utils/common/pagination";

const DESKTOP_SIBLING_COUNT = 2;
const MOBILE_SIBLING_COUNT = 1;

const itemClassName =
  "flex size-9 items-center justify-center rounded-lg text-body-2 md:size-8";

const linkClassName = cn(
  itemClassName,
  "text-fg-secondary transition-colors duration-200 hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
);

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  getHref: (page: number) => string;
  onNavigate?: () => void;
  disabled?: boolean;
  className?: string;
};

export default function Pagination({
  currentPage,
  totalPages,
  getHref,
  onNavigate,
  disabled = false,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const renderPageLinks = (siblingCount: number) =>
    getPageItems(currentPage, totalPages, siblingCount).map((item, index) => {
      if (item === ELLIPSIS) {
        return (
          <li
            key={`${ELLIPSIS}-${index}`}
            aria-hidden
            className={cn(itemClassName, "text-fg-tertiary")}
          >
            …
          </li>
        );
      }

      return (
        <li key={item}>
          {item === currentPage ? (
            <span
              aria-current="page"
              className={cn(
                itemClassName,
                "bg-primary-strong font-bold text-white",
              )}
            >
              {item}
            </span>
          ) : (
            <Link
              href={getHref(item)}
              scroll={false}
              aria-label={`${item}페이지`}
              onClick={onNavigate}
              className={linkClassName}
            >
              {item}
            </Link>
          )}
        </li>
      );
    });

  const renderStepLink = (direction: "prev" | "next") => {
    const targetPage = direction === "prev" ? currentPage - 1 : currentPage + 1;
    const isAvailable = targetPage >= 1 && targetPage <= totalPages;
    const icon = (
      <ChevronDownIcon
        aria-hidden
        className={cn(
          "size-5",
          direction === "prev" ? "rotate-90" : "-rotate-90",
        )}
      />
    );

    if (!isAvailable) {
      return (
        <span
          aria-hidden
          className={cn(itemClassName, "text-fg-secondary opacity-40")}
        >
          {icon}
        </span>
      );
    }

    return (
      <Link
        href={getHref(targetPage)}
        scroll={false}
        aria-label={direction === "prev" ? "이전 페이지" : "다음 페이지"}
        onClick={onNavigate}
        className={linkClassName}
      >
        {icon}
      </Link>
    );
  };

  return (
    <nav
      aria-label="페이지 이동"
      inert={disabled}
      className={cn(
        "flex items-center justify-center gap-1 transition-opacity",
        disabled && "opacity-50",
        className,
      )}
    >
      {renderStepLink("prev")}
      <ol className="flex items-center gap-1 md:hidden">
        {renderPageLinks(MOBILE_SIBLING_COUNT)}
      </ol>
      <ol className="hidden items-center gap-1 md:flex">
        {renderPageLinks(DESKTOP_SIBLING_COUNT)}
      </ol>
      {renderStepLink("next")}
    </nav>
  );
}
