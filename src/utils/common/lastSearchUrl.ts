const STORAGE_KEY = "cdri:last-search-url";

export const SEARCH_PATH = "/search";

const listeners = new Set<() => void>();

const isSearchUrl = (url: string | null): url is string =>
  url === SEARCH_PATH || Boolean(url?.startsWith(`${SEARCH_PATH}?`));

export const getLastSearchUrl = () => {
  try {
    const url = window.sessionStorage.getItem(STORAGE_KEY);
    return isSearchUrl(url) ? url : SEARCH_PATH;
  } catch {
    return SEARCH_PATH;
  }
};

export const saveLastSearchUrl = (url: string) => {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, url);
  } catch {
    return;
  }
  listeners.forEach((listener) => listener());
};

export const subscribeLastSearchUrl = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
