import "server-only";
import { BOOK_PAGE_SIZE } from "../constants";
import type { Book, BookSearchParams, BookSearchResponse } from "../types";

const KAKAO_BOOK_SEARCH_URL = "https://dapi.kakao.com/v3/search/book";
const KAKAO_TIMEOUT_MS = 5000;

type KakaoBookDocument = {
  title: string;
  contents: string;
  url: string;
  isbn: string;
  datetime: string;
  authors: string[];
  publisher: string;
  price: number;
  sale_price: number;
  thumbnail: string;
};

type KakaoBookSearchResult = {
  meta: {
    total_count: number;
    pageable_count: number;
    is_end: boolean;
  };
  documents: KakaoBookDocument[];
};

export class KakaoApiKeyMissingError extends Error {
  constructor() {
    super("KAKAO_REST_API_KEY is not set");
    this.name = "KakaoApiKeyMissingError";
  }
}

export class KakaoUpstreamError extends Error {
  constructor(
    readonly status: number,
    readonly body: string,
  ) {
    super(`Kakao book search failed with status ${status}`);
    this.name = "KakaoUpstreamError";
  }
}

const toBookId = ({ isbn, title, publisher, datetime }: KakaoBookDocument) =>
  isbn.trim() || `${title}|${publisher}|${datetime}`;

const toBook = (document: KakaoBookDocument): Book => ({
  id: toBookId(document),
  title: document.title,
  contents: document.contents,
  url: document.url,
  isbn: document.isbn.trim(),
  authors: document.authors,
  publisher: document.publisher,
  publishedAt: document.datetime,
  price: document.price,
  salePrice: document.sale_price > 0 ? document.sale_price : null,
  thumbnail: document.thumbnail || null,
});

const buildSearchUrl = ({ query, target, page }: BookSearchParams) => {
  const url = new URL(KAKAO_BOOK_SEARCH_URL);
  url.searchParams.set("query", query);
  url.searchParams.set("page", String(page));
  url.searchParams.set("size", String(BOOK_PAGE_SIZE));
  if (target) {
    url.searchParams.set("target", target);
  }
  return url;
};

export async function searchKakaoBooks(
  params: BookSearchParams,
  signal?: AbortSignal,
): Promise<BookSearchResponse> {
  const apiKey = process.env.KAKAO_REST_API_KEY;
  if (!apiKey) {
    throw new KakaoApiKeyMissingError();
  }

  const timeoutSignal = AbortSignal.timeout(KAKAO_TIMEOUT_MS);
  const response = await fetch(buildSearchUrl(params), {
    headers: { Authorization: `KakaoAK ${apiKey}` },
    signal: signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal,
  });

  if (!response.ok) {
    throw new KakaoUpstreamError(response.status, await response.text());
  }

  const { meta, documents }: KakaoBookSearchResult = await response.json();

  return {
    books: documents.map(toBook),
    meta: {
      totalCount: meta.total_count,
      pageableCount: meta.pageable_count,
      isEnd: meta.is_end,
    },
  };
}
