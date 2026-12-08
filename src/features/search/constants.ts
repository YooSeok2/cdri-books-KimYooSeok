import type { SearchTarget } from "@/features/book/types";

export const DETAIL_SEARCH_OPTIONS: readonly {
  value: SearchTarget;
  label: string;
}[] = [
  { value: "title", label: "제목" },
  { value: "person", label: "저자명" },
  { value: "publisher", label: "출판사" },
];

export const DEFAULT_DETAIL_TARGET: SearchTarget = "title";
