import type { ComponentProps } from "react";
import BookListItem from "@/features/book/components/BookListItem";
import type { Book } from "@/features/book/types";

type BookListProps = ComponentProps<"ul"> & {
  books: Book[];
};

export default function BookList({ books, ...props }: BookListProps) {
  return (
    <ul {...props}>
      {books.map((book, index) => (
        <BookListItem key={`${book.id}:${index}`} book={book} />
      ))}
    </ul>
  );
}
