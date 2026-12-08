import HeartIcon from "@/assets/icons/heart.svg";
import SearchIcon from "@/assets/icons/search.svg";

export const NAV_ITEMS = [
  { href: "/search", label: "도서 검색", icon: SearchIcon },
  { href: "/wishlist", label: "내가 찜한 책", icon: HeartIcon },
] as const;

export const NAV_LABEL = "주요 메뉴";

export const isActivePath = (pathname: string, href: string) =>
  pathname.startsWith(href);
