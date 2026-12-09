import HeartIcon from "@/assets/icons/heart.svg";
import SearchIcon from "@/assets/icons/search.svg";

export const NAV_ITEMS = [
  { path: "/search", label: "도서 검색", shortLabel: "검색", icon: SearchIcon },
  {
    path: "/wishlist",
    label: "내가 찜한 책",
    shortLabel: "찜한 책",
    icon: HeartIcon,
  },
] as const;

export const NAV_LABEL = "주요 메뉴";
