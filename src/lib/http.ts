export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type QueryParamValue = string | number | boolean | null | undefined;

type RequestOptions = {
  params?: Record<string, QueryParamValue>;
  signal?: AbortSignal;
};

const NETWORK_ERROR_STATUS = 0;
const NETWORK_ERROR_MESSAGE = "네트워크 연결을 확인해주세요.";
const DEFAULT_ERROR_MESSAGE =
  "요청을 처리하지 못했습니다. 잠시 후 다시 시도해주세요.";

const buildUrl = (url: string, params: RequestOptions["params"] = {}) => {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.set(key, String(value));
    }
  });
  const queryString = searchParams.toString();
  return queryString ? `${url}?${queryString}` : url;
};

const readErrorMessage = async (response: Response) => {
  const body: unknown = await response.json().catch(() => null);
  if (
    typeof body === "object" &&
    body !== null &&
    "message" in body &&
    typeof body.message === "string"
  ) {
    return body.message;
  }
  return DEFAULT_ERROR_MESSAGE;
};

async function request<T>(
  url: string,
  { params, signal }: RequestOptions = {},
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(buildUrl(url, params), {
      headers: { Accept: "application/json" },
      signal,
    });
  } catch (error) {
    if (signal?.aborted) {
      throw error;
    }
    throw new ApiError(NETWORK_ERROR_STATUS, NETWORK_ERROR_MESSAGE);
  }

  if (!response.ok) {
    throw new ApiError(response.status, await readErrorMessage(response));
  }

  return response.json() as Promise<T>;
}

export const http = {
  get: <T>(url: string, options?: RequestOptions) => request<T>(url, options),
};
