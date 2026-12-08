import type { Book } from "@/features/book/types";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { toggleWish } from "@/redux/slices/wishlistSlice";

export function useBookWish(book: Book) {
  const dispatch = useAppDispatch();
  const isHydrated = useAppSelector((state) => state.wishlist.hydrated);
  const isWished = useAppSelector((state) =>
    state.wishlist.books.some((wished) => wished.id === book.id),
  );

  return {
    isWished,
    isHydrated,
    toggle: () => dispatch(toggleWish(book)),
  };
}
