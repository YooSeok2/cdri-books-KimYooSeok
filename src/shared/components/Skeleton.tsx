import type { ComponentProps } from "react";
import { cn } from "@/utils/common/cn";

export default function Skeleton({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      className={cn(
        "block animate-pulse rounded-md bg-surface-muted",
        className,
      )}
      {...props}
    />
  );
}
