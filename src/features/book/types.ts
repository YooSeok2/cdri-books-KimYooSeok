export type SearchTarget = "title" | "person" | "publisher";

export type Book = {
  id: string;
  title: string;
  contents: string;
  url: string;
  isbn: string;
  authors: string[];
  publisher: string;
  publishedAt: string;
  price: number;
  salePrice: number | null;
  thumbnail: string | null;
};

export type BookSearchParams = {
  query: string;
  target?: SearchTarget;
  page: number;
};

export type BookSearchMeta = {
  totalCount: number;
  pageableCount: number;
  isEnd: boolean;
};

export type BookSearchResponse = {
  books: Book[];
  meta: BookSearchMeta;
};
