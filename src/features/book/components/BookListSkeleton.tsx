import Skeleton from "@/shared/components/Skeleton";
import { cn } from "@/utils/common/cn";

const SKELETON_COUNT = 5;

export default function BookListSkeleton({
  className,
}: {
  className?: string;
}) {
  return (
    <ul aria-busy aria-label="도서 목록 불러오는 중" className={className}>
      {Array.from({ length: SKELETON_COUNT }, (_, index) => (
        <li
          key={index}
          className={cn(
            "flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line py-4",
            "md:h-25 md:flex-nowrap md:gap-0",
          )}
        >
          <Skeleton className="h-23 w-16 md:h-17 md:w-12" />
          <div className="flex flex-1 flex-col gap-2 md:ml-8">
            <Skeleton className="h-5 w-3/4 md:w-1/2" />
            <Skeleton className="h-4 w-1/3" />
          </div>
          <div className="flex w-full gap-2 md:w-auto">
            <Skeleton className="h-11 flex-1 md:w-28.75 md:flex-none" />
            <Skeleton className="h-11 flex-1 md:w-28.75 md:flex-none" />
          </div>
        </li>
      ))}
    </ul>
  );
}
