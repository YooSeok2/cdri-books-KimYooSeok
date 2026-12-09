import type { ComponentProps } from "react";
import BookListItem from "@/features/book/components/BookListItem";
import type { Book } from "@/features/book/types";

type BookListProps = ComponentProps<"ul"> & {
  books: Book[];
};

export default function BookList({ books, ...props }: BookListProps) {
  const occurrences = new Map<string, number>();

  return (
    <ul {...props}>
      {books.map((book) => {
        const occurrence = occurrences.get(book.id) ?? 0;
        occurrences.set(book.id, occurrence + 1);
        return <BookListItem key={`${book.id}#${occurrence}`} book={book} />;
      })}
    </ul>
  );
}
