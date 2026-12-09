import type { Ref } from "react";
import Skeleton from "@/shared/components/Skeleton";

type ResultHeaderProps = {
  label: string;
  count?: number;
  ref?: Ref<HTMLHeadingElement>;
};

export default function ResultHeader({ label, count, ref }: ResultHeaderProps) {
  return (
    <h2
      ref={ref}
      tabIndex={-1}
      className="mt-6 flex scroll-mt-18 items-center gap-4 text-body-2 text-fg-primary outline-none md:scroll-mt-22"
    >
      <span>{label}</span>
      <span aria-live="polite" className="flex items-center">
        총
        {count === undefined ? (
          <Skeleton className="mx-1 h-4 w-8" />
        ) : (
          <strong className="mx-0.5 font-medium text-primary-strong">
            {count.toLocaleString()}
          </strong>
        )}
        건
      </span>
    </h2>
  );
}
