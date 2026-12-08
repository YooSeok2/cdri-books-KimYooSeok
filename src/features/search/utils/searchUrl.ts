import { BOOK_SEARCH_TARGETS, MAX_BOOK_PAGE } from "@/features/book/constants";
import type { BookSearchParams, SearchTarget } from "@/features/book/types";

const SEARCH_PATH = "/search";

type ReadableSearchParams = Pick<URLSearchParams, "get">;

const isSearchTarget = (value: string | null): value is SearchTarget =>
  value !== null && (BOOK_SEARCH_TARGETS as readonly string[]).includes(value);

const toPage = (rawPage: string | null) => {
  const page = Number(rawPage);
  if (!Number.isInteger(page) || page < 1) return 1;
  return Math.min(page, MAX_BOOK_PAGE);
};

export const parseSearchParams = (
  searchParams: ReadableSearchParams,
): BookSearchParams => {
  const rawTarget = searchParams.get("target");

  return {
    query: searchParams.get("query")?.trim() ?? "",
    target: isSearchTarget(rawTarget) ? rawTarget : undefined,
    page: toPage(searchParams.get("page")),
  };
};

export const buildSearchUrl = ({
  query,
  target,
  page = 1,
}: {
  query: string;
  target?: SearchTarget;
  page?: number;
}) => {
  const params = new URLSearchParams({ query });
  if (target) params.set("target", target);
  if (page > 1) params.set("page", String(page));

  return `${SEARCH_PATH}?${params}`;
};
