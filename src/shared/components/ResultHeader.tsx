import Skeleton from "@/shared/components/Skeleton";

type ResultHeaderProps = {
  label: string;
  count?: number;
};

export default function ResultHeader({ label, count }: ResultHeaderProps) {
  return (
    <div className="mt-6 flex items-center gap-4 text-body-2 text-fg-primary">
      <span>{label}</span>
      <span aria-live="polite" className="flex items-center">
        총
        {count === undefined ? (
          <Skeleton className="mx-1 h-4 w-8" />
        ) : (
          <strong className="mx-0.5 font-medium text-primary">
            {count.toLocaleString()}
          </strong>
        )}
        건
      </span>
    </div>
  );
}
