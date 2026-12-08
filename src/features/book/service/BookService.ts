import Service from "@/lib/Service";
import type { BookSearchParams, BookSearchResponse } from "../types";

class BookService extends Service {
  searchBooks(params: BookSearchParams, signal?: AbortSignal) {
    return this.http.get<BookSearchResponse>("/api/books", { params, signal });
  }
}

const bookService = new BookService();

export default bookService;
