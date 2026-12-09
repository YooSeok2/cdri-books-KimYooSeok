export const ELLIPSIS = "ellipsis";

export type PageItem = number | typeof ELLIPSIS;

export const getTotalPages = (
  itemCount: number,
  pageSize: number,
  maxPage = Number.POSITIVE_INFINITY,
) => Math.min(Math.ceil(itemCount / pageSize), maxPage);

export const parsePageParam = (rawPage: string | null) => {
  const page = Number(rawPage);
  return Number.isInteger(page) && page >= 1 ? page : 1;
};

export const paginate = <T>(items: T[], page: number, pageSize: number) =>
  items.slice((page - 1) * pageSize, page * pageSize);

export const clampPage = (page: number, totalPages: number) =>
  Math.min(Math.max(page, 1), Math.max(totalPages, 1));

export const getPageItems = (
  currentPage: number,
  totalPages: number,
  siblingCount: number,
): PageItem[] => {
  if (totalPages <= 1) return [];

  const start = Math.max(currentPage - siblingCount, 1);
  const end = Math.min(currentPage + siblingCount, totalPages);
  const items: PageItem[] = [];

  if (start > 1) {
    items.push(1);
    if (start === 3) items.push(2);
    if (start > 3) items.push(ELLIPSIS);
  }

  for (let page = start; page <= end; page += 1) {
    items.push(page);
  }

  if (end < totalPages) {
    if (end === totalPages - 2) items.push(totalPages - 1);
    if (end < totalPages - 2) items.push(ELLIPSIS);
    items.push(totalPages);
  }

  return items;
};
