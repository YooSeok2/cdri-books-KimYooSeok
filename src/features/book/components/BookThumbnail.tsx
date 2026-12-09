"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { cn } from "@/utils/common/cn";

const THUMBNAIL_STYLES = {
  collapsed: {
    frame: "h-23 w-16 rounded md:h-17 md:w-12",
    sizes: "64px",
    loading: "lazy",
  },
  expanded: {
    frame: "h-57.5 w-40 rounded-lg lg:h-70 lg:w-52.5",
    sizes: "(min-width: 1024px) 210px, 160px",
    loading: "eager",
  },
} as const;

type BookThumbnailProps = {
  src: string | null;
  variant: keyof typeof THUMBNAIL_STYLES;
  className?: string;
  children?: ReactNode;
};

export default function BookThumbnail({
  src,
  variant,
  className,
  children,
}: BookThumbnailProps) {
  const [hasError, setHasError] = useState(false);
  const { frame, sizes, loading } = THUMBNAIL_STYLES[variant];
  const showFallback = !src || hasError;

  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden bg-surface-muted shadow-sm",
        frame,
        className,
      )}
    >
      {showFallback ? (
        <Image
          src="/images/icon-book.png"
          alt=""
          width={80}
          height={80}
          className="absolute top-1/2 left-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2"
        />
      ) : (
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          loading={loading}
          className="object-cover"
          onError={() => setHasError(true)}
        />
      )}
      {children}
    </div>
  );
}
