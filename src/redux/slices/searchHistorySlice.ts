import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export const MAX_SEARCH_HISTORY = 8;

interface SearchHistoryState {
  keywords: string[];
  hydrated: boolean;
}

const initialState: SearchHistoryState = {
  keywords: [],
  hydrated: false,
};

const searchHistorySlice = createSlice({
  name: "searchHistory",
  initialState,
  reducers: {
    addKeyword(state, action: PayloadAction<string>) {
      const keyword = action.payload.trim();
      if (!keyword) return;

      const rest = state.keywords.filter((saved) => saved !== keyword);
      state.keywords = [keyword, ...rest].slice(0, MAX_SEARCH_HISTORY);
    },
    removeKeyword(state, action: PayloadAction<string>) {
      state.keywords = state.keywords.filter(
        (keyword) => keyword !== action.payload,
      );
    },
    hydrateSearchHistory(state, action: PayloadAction<string[]>) {
      state.keywords = action.payload.slice(0, MAX_SEARCH_HISTORY);
      state.hydrated = true;
    },
  },
});

export const { addKeyword, removeKeyword, hydrateSearchHistory } =
  searchHistorySlice.actions;
export default searchHistorySlice.reducer;
