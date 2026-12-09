"use client";

import { useState, type MouseEvent } from "react";
import HeartIcon from "@/assets/icons/heart.svg";
import { useBookWish } from "@/features/book/hooks/useBookWish";
import type { Book } from "@/features/book/types";
import { cn } from "@/utils/common/cn";

const WISH_BUTTON_STYLES = {
  collapsed: { button: "size-10 md:size-8", icon: "size-5 md:size-4" },
  expanded: { button: "size-10", icon: "size-6" },
} as const;

type WishButtonProps = {
  book: Book;
  variant: keyof typeof WISH_BUTTON_STYLES;
};

export default function WishButton({ book, variant }: WishButtonProps) {
  const { isWished, isHydrated, toggle } = useBookWish(book);
  const [hasToggled, setHasToggled] = useState(false);
  const styles = WISH_BUTTON_STYLES[variant];

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setHasToggled(true);
    toggle();
  };

  return (
    <button
      type="button"
      aria-pressed={isWished}
      aria-label={`${book.title} 찜하기`}
      disabled={!isHydrated}
      onClick={handleClick}
      className={cn(
        "absolute top-[-6px] right-[-6px] flex items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
        styles.button,
      )}
    >
      <HeartIcon
        key={String(isWished)}
        aria-hidden
        className={cn(
          styles.icon,
          "drop-shadow-sm",
          isWished ? "text-heart" : "stroke-white stroke-2 text-black/25",
          isWished && hasToggled && "animate-heart-pop",
        )}
      />
    </button>
  );
}
