import { useAppSelector } from "@/redux/hooks";

export function useWishlist() {
  const { books, hydrated } = useAppSelector((state) => state.wishlist);

  return {
    books,
    isHydrated: hydrated,
  };
}
