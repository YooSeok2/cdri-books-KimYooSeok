import type { Book } from "@/features/book/types";
import { formatPrice, getPriceDisplay } from "@/features/book/utils/price";
import { cn } from "@/utils/common/cn";

const UNAVAILABLE_LABEL = "가격 정보 없음";

type BookPriceProps = {
  book: Pick<Book, "price" | "salePrice">;
  variant: "collapsed" | "expanded";
  className?: string;
};

function PriceRow({
  label,
  value,
  isStruck = false,
}: {
  label: string;
  value: number;
  isStruck?: boolean;
}) {
  return (
    <div className="flex items-baseline gap-2">
      <dt className="w-10 shrink-0 text-caption text-fg-tertiary md:text-right">
        {label}
      </dt>
      <dd
        className={cn(
          isStruck
            ? "text-body-1 text-fg-tertiary line-through"
            : "text-title-2 text-fg-primary",
        )}
      >
        {formatPrice(value)}
      </dd>
    </div>
  );
}

export default function BookPrice({
  book,
  variant,
  className,
}: BookPriceProps) {
  const display = getPriceDisplay(book);

  if (display.type === "unavailable") {
    return (
      <span className={cn("text-body-2 text-fg-tertiary", className)}>
        {UNAVAILABLE_LABEL}
      </span>
    );
  }

  if (variant === "collapsed") {
    return (
      <span
        className={cn(
          "text-title-3 whitespace-nowrap text-fg-primary md:text-title-2",
          className,
        )}
      >
        {formatPrice(
          display.type === "discounted" ? display.salePrice : display.price,
        )}
      </span>
    );
  }

  return (
    <dl className={cn("flex flex-col gap-1 md:items-end", className)}>
      {display.type === "discounted" ? (
        <>
          <PriceRow label="원가" value={display.price} isStruck />
          <PriceRow label="할인가" value={display.salePrice} />
        </>
      ) : (
        <PriceRow label="원가" value={display.price} />
      )}
    </dl>
  );
}
