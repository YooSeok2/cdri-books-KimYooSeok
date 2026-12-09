const WISHLIST_PATH = "/wishlist";

export const buildWishlistUrl = (page: number) =>
  page > 1 ? `${WISHLIST_PATH}?page=${page}` : WISHLIST_PATH;
