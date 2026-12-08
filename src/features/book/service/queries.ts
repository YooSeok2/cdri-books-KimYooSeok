import { queryOptions } from "@tanstack/react-query";
import bookService from "./BookService";
import type { BookSearchParams } from "../types";

export const bookQueryKeys = {
  all: ["books"] as const,
  search: (params: BookSearchParams) =>
    [...bookQueryKeys.all, "search", params] as const,
};

export const bookQueryOptions = {
  search: (params: BookSearchParams) =>
    queryOptions({
      queryKey: bookQueryKeys.search(params),
      queryFn: ({ signal }) => bookService.searchBooks(params, signal),
    }),
};
