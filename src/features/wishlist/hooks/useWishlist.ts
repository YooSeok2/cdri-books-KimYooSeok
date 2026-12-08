import type { Book } from "@/features/book/types";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { toggleWish } from "@/redux/slices/wishlistSlice";

export function useWishlist() {
  const dispatch = useAppDispatch();
  const { books, hydrated } = useAppSelector((state) => state.wishlist);

  const isWished = (id: string) => books.some((book) => book.id === id);

  return {
    books,
    isHydrated: hydrated,
    isWished,
    toggleWish: (book: Book) => dispatch(toggleWish(book)),
  };
}
