import type { MouseEvent } from "react";
import CloseIcon from "@/assets/icons/close.svg";
import Button from "@/shared/components/Button";
import { cn } from "@/utils/common/cn";

type SearchHistoryProps = {
  id: string;
  keywords: string[];
  activeIndex: number;
  onSelect: (keyword: string) => void;
  onRemove: (keyword: string) => void;
};

export const getHistoryOptionId = (listId: string, index: number) =>
  `${listId}-option-${index}`;

const keepInputFocus = (event: MouseEvent) => event.preventDefault();

export default function SearchHistory({
  id,
  keywords,
  activeIndex,
  onSelect,
  onRemove,
}: SearchHistoryProps) {
  return (
    <ul
      id={id}
      role="listbox"
      aria-label="최근 검색어"
      className="absolute inset-x-0 top-full z-30 rounded-b-3xl bg-surface-muted pb-3"
    >
      {keywords.map((keyword, index) => (
        <li
          key={keyword}
          id={getHistoryOptionId(id, index)}
          role="option"
          aria-selected={index === activeIndex}
          onMouseDown={keepInputFocus}
          onClick={() => onSelect(keyword)}
          className={cn(
            "flex h-10 cursor-pointer items-center justify-between gap-2 pr-2 pl-11 text-body-2 text-fg-secondary hover:bg-surface-subtle",
            index === activeIndex && "bg-surface-subtle",
          )}
        >
          <span className="truncate">{keyword}</span>
          <Button
            variant="ghost"
            size="icon"
            tabIndex={-1}
            aria-label={`${keyword} 검색 기록 삭제`}
            onMouseDown={keepInputFocus}
            onClick={(event) => {
              event.stopPropagation();
              onRemove(keyword);
            }}
          >
            <CloseIcon aria-hidden className="size-4" />
          </Button>
        </li>
      ))}
    </ul>
  );
}
