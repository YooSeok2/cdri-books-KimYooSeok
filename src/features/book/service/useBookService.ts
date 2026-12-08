import { useQuery } from "@tanstack/react-query";
import { bookQueryOptions } from "./queries";
import type { BookSearchParams } from "../types";

const isSameSearch = (a: BookSearchParams, b: BookSearchParams) =>
  a.query === b.query && a.target === b.target;

export function useBookSearch(params: BookSearchParams) {
  return useQuery({
    ...bookQueryOptions.search(params),
    enabled: params.query.trim().length > 0,
    placeholderData: (previousData, previousQuery) => {
      const previousParams = previousQuery?.queryKey[2];
      return previousParams && isSameSearch(previousParams, params)
        ? previousData
        : undefined;
    },
  });
}
