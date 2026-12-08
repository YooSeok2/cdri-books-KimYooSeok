import type { Book } from "@/features/book/types";

export type PriceDisplay =
  | { type: "unavailable" }
  | { type: "regular"; price: number }
  | { type: "discounted"; price: number; salePrice: number };

const priceFormatter = new Intl.NumberFormat("ko-KR");

export const formatPrice = (value: number) =>
  `${priceFormatter.format(value)}원`;

export const getPriceDisplay = ({
  price,
  salePrice,
}: Pick<Book, "price" | "salePrice">): PriceDisplay => {
  if (price <= 0) return { type: "unavailable" };

  const isDiscounted = salePrice !== null && salePrice > 0 && salePrice < price;
  return isDiscounted
    ? { type: "discounted", price, salePrice }
    : { type: "regular", price };
};
