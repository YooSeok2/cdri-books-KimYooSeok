import type { Book } from "@/features/book/types";
import Button, { buttonVariants } from "@/shared/components/Button";
import { cn } from "@/utils/common/cn";

const PURCHASE_LABEL = "구매하기";

type PurchaseLinkProps = {
  book: Pick<Book, "title" | "url">;
  className?: string;
};

export default function PurchaseLink({ book, className }: PurchaseLinkProps) {
  if (!book.url) {
    return (
      <Button disabled className={className}>
        {PURCHASE_LABEL}
      </Button>
    );
  }

  return (
    <a
      href={book.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${book.title} ${PURCHASE_LABEL} (새 탭)`}
      className={cn(buttonVariants({ variant: "primary" }), className)}
    >
      {PURCHASE_LABEL}
    </a>
  );
}
