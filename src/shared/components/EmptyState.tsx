import Image from "next/image";
import type { ComponentProps } from "react";
import Txt from "@/shared/components/Txt";
import { cn } from "@/utils/common/cn";

type EmptyStateProps = ComponentProps<"div"> & {
  message: string;
};

export default function EmptyState({
  message,
  className,
  children,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center pt-20 text-center md:pt-30",
        className,
      )}
      {...props}
    >
      <Image src="/images/icon-book.png" alt="" width={80} height={80} />
      <Txt as="p" className="mt-3 text-fg-tertiary">
        {message}
      </Txt>
      {children}
    </div>
  );
}
