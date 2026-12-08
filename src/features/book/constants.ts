import type { SearchTarget } from "./types";

export const BOOK_PAGE_SIZE = 10;
export const MAX_BOOK_PAGE = 50;
export const MAX_QUERY_LENGTH = 100;
export const BOOK_SEARCH_TARGETS: readonly SearchTarget[] = [
  "title",
  "person",
  "publisher",
];
