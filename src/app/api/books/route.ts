import type { NextRequest } from "next/server";
import {
  BOOK_SEARCH_TARGETS,
  MAX_BOOK_PAGE,
  MAX_QUERY_LENGTH,
} from "@/features/book/constants";
import {
  KakaoApiKeyMissingError,
  KakaoUpstreamError,
  searchKakaoBooks,
} from "@/features/book/server/kakaoBookApi";
import type { BookSearchParams, SearchTarget } from "@/features/book/types";

const CLIENT_CLOSED_REQUEST = 499;

type ParseResult =
  { ok: true; params: BookSearchParams } | { ok: false; message: string };

const isSearchTarget = (value: string): value is SearchTarget =>
  (BOOK_SEARCH_TARGETS as readonly string[]).includes(value);

const isPageInRange = (rawPage: string) => {
  const page = Number(rawPage);
  return /^\d+$/.test(rawPage) && page >= 1 && page <= MAX_BOOK_PAGE;
};

function parseSearchParams(searchParams: URLSearchParams): ParseResult {
  const query = searchParams.get("query")?.trim() ?? "";
  if (!query) {
    return { ok: false, message: "검색어를 입력해주세요." };
  }
  if (query.length > MAX_QUERY_LENGTH) {
    return {
      ok: false,
      message: `검색어는 ${MAX_QUERY_LENGTH}자 이하로 입력해주세요.`,
    };
  }

  const rawTarget = searchParams.get("target");
  const target =
    rawTarget === null
      ? undefined
      : isSearchTarget(rawTarget)
        ? rawTarget
        : null;
  if (target === null) {
    return { ok: false, message: "지원하지 않는 검색 조건입니다." };
  }

  const rawPage = searchParams.get("page") ?? "1";
  if (!isPageInRange(rawPage)) {
    return { ok: false, message: "올바르지 않은 페이지입니다." };
  }

  return { ok: true, params: { query, target, page: Number(rawPage) } };
}

const getErrorName = (error: unknown) =>
  typeof error === "object" && error !== null && "name" in error
    ? String(error.name)
    : "";

const errorResponse = (status: number, message: string) =>
  Response.json({ message }, { status });

export async function GET(request: NextRequest) {
  const parsed = parseSearchParams(request.nextUrl.searchParams);
  if (!parsed.ok) {
    return errorResponse(400, parsed.message);
  }

  try {
    const result = await searchKakaoBooks(parsed.params, request.signal);
    return Response.json(result);
  } catch (error) {
    if (error instanceof KakaoApiKeyMissingError) {
      console.error(error.message);
      return errorResponse(500, "서버 설정 오류로 도서를 검색할 수 없습니다.");
    }
    if (error instanceof KakaoUpstreamError) {
      console.error(error.message, error.body);
      return errorResponse(
        502,
        "도서 검색 서비스에 일시적인 문제가 있습니다. 잠시 후 다시 시도해주세요.",
      );
    }

    const errorName = getErrorName(error);
    if (errorName === "TimeoutError") {
      return errorResponse(
        504,
        "도서 검색 응답이 지연되고 있습니다. 잠시 후 다시 시도해주세요.",
      );
    }
    if (errorName === "AbortError") {
      return new Response(null, { status: CLIENT_CLOSED_REQUEST });
    }

    console.error(error);
    return errorResponse(502, "도서 검색 서비스에 연결하지 못했습니다.");
  }
}
