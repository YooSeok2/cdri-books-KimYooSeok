import { isAnyOf, type Middleware } from "@reduxjs/toolkit";
import type { Book } from "@/features/book/types";
import type { RootState } from "@/redux/rootReducer";
import { addKeyword, removeKeyword } from "@/redux/slices/searchHistorySlice";
import { toggleWish } from "@/redux/slices/wishlistSlice";
import { readStorage, writeStorage } from "@/utils/common/storage";

export const STORAGE_KEYS = {
  wishlist: "cdri:wishlist:v1",
  searchHistory: "cdri:search-history:v1",
} as const;

const PERSISTED_KEYS: string[] = Object.values(STORAGE_KEYS);

export const isPersistedKey = (key: string | null) =>
  key === null || PERSISTED_KEYS.includes(key);

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

const isBook = (value: unknown): value is Book =>
  typeof value === "object" &&
  value !== null &&
  "id" in value &&
  typeof value.id === "string" &&
  "title" in value &&
  typeof value.title === "string";

const isBookArray = (value: unknown): value is Book[] =>
  Array.isArray(value) && value.every(isBook);

export const loadSearchHistory = () =>
  readStorage(STORAGE_KEYS.searchHistory, isStringArray) ?? [];

export const loadWishlist = () =>
  readStorage(STORAGE_KEYS.wishlist, isBookArray) ?? [];

const isSearchHistoryChange = isAnyOf(addKeyword, removeKeyword);

export const persistenceMiddleware: Middleware<object, RootState> =
  (store) => (next) => (action) => {
    const result = next(action);

    if (isSearchHistoryChange(action)) {
      writeStorage(
        STORAGE_KEYS.searchHistory,
        store.getState().searchHistory.keywords,
      );
    }
    if (toggleWish.match(action)) {
      writeStorage(STORAGE_KEYS.wishlist, store.getState().wishlist.books);
    }

    return result;
  };
