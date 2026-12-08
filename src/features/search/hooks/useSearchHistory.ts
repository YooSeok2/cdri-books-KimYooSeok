import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addKeyword, removeKeyword } from "@/redux/slices/searchHistorySlice";

export function useSearchHistory() {
  const dispatch = useAppDispatch();
  const { keywords, hydrated } = useAppSelector((state) => state.searchHistory);

  return {
    keywords,
    isHydrated: hydrated,
    addKeyword: (keyword: string) => dispatch(addKeyword(keyword)),
    removeKeyword: (keyword: string) => dispatch(removeKeyword(keyword)),
  };
}
