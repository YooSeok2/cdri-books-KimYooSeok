import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Book } from "@/features/book/types";

interface WishlistState {
  books: Book[];
  hydrated: boolean;
}

const initialState: WishlistState = {
  books: [],
  hydrated: false,
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    toggleWish(state, action: PayloadAction<Book>) {
      const book = action.payload;
      const isWished = state.books.some((wished) => wished.id === book.id);

      state.books = isWished
        ? state.books.filter((wished) => wished.id !== book.id)
        : [book, ...state.books];
    },
    hydrateWishlist(state, action: PayloadAction<Book[]>) {
      state.books = action.payload;
      state.hydrated = true;
    },
  },
});

export const { toggleWish, hydrateWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
