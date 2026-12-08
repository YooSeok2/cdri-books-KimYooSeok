"use client";

import {
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import CloseIcon from "@/assets/icons/close.svg";
import SearchIcon from "@/assets/icons/search.svg";
import { MAX_QUERY_LENGTH } from "@/features/book/constants";
import SearchHistory, {
  getHistoryOptionId,
} from "@/features/search/components/SearchHistory";
import { useSearchHistory } from "@/features/search/hooks/useSearchHistory";
import { useSearchNavigation } from "@/features/search/hooks/useSearchNavigation";
import Button from "@/shared/components/Button";
import { cn } from "@/utils/common/cn";

type SearchBarProps = {
  initialQuery: string;
};

const NO_ACTIVE_INDEX = -1;

export default function SearchBar({ initialQuery }: SearchBarProps) {
  const { runSearch } = useSearchNavigation();
  const { keywords, isHydrated, removeKeyword } = useSearchHistory();
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const [value, setValue] = useState(initialQuery);
  const [syncedQuery, setSyncedQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(NO_ACTIVE_INDEX);

  if (initialQuery !== syncedQuery) {
    setSyncedQuery(initialQuery);
    setValue(initialQuery);
  }

  const isHistoryVisible = isOpen && isHydrated && keywords.length > 0;
  const activeKeyword = isHistoryVisible ? keywords[activeIndex] : undefined;

  const openHistory = () => setIsOpen(true);

  const closeHistory = () => {
    setIsOpen(false);
    setActiveIndex(NO_ACTIVE_INDEX);
  };

  const search = (query: string) => {
    if (!runSearch(query)) return;
    setValue(query.trim());
    closeHistory();
  };

  const removeHistory = (keyword: string) => {
    removeKeyword(keyword);
    setActiveIndex((index) => Math.min(index, keywords.length - 2));
  };

  const moveActiveIndex = (step: 1 | -1) => {
    openHistory();
    setActiveIndex((index) => {
      const next = index + step;
      if (next < 0) return keywords.length - 1;
      if (next >= keywords.length) return 0;
      return next;
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;

    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp":
        if (keywords.length === 0) return;
        event.preventDefault();
        moveActiveIndex(event.key === "ArrowDown" ? 1 : -1);
        return;
      case "Escape":
        closeHistory();
        return;
      case "Enter":
        if (!activeKeyword) return;
        event.preventDefault();
        search(activeKeyword);
        return;
      case "Delete":
        if (!activeKeyword) return;
        event.preventDefault();
        removeHistory(activeKeyword);
        return;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    search(value);
  };

  const clearValue = () => {
    setValue("");
    inputRef.current?.focus();
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="relative min-w-0 flex-1 md:max-w-120"
    >
      <div
        className={cn(
          "flex h-12 items-center gap-2 rounded-3xl bg-surface-muted pr-2 pl-4",
          isHistoryVisible && "rounded-b-none",
        )}
      >
        <SearchIcon aria-hidden className="size-5 shrink-0 text-fg-primary" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-label="검색어"
          aria-autocomplete="list"
          aria-expanded={isHistoryVisible}
          aria-controls={listId}
          aria-activedescendant={
            activeKeyword ? getHistoryOptionId(listId, activeIndex) : undefined
          }
          enterKeyHint="search"
          autoComplete="off"
          maxLength={MAX_QUERY_LENGTH}
          placeholder="검색어를 입력하세요"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setActiveIndex(NO_ACTIVE_INDEX);
            openHistory();
          }}
          onFocus={openHistory}
          onClick={openHistory}
          onBlur={closeHistory}
          onKeyDown={handleKeyDown}
          className="h-full min-w-0 flex-1 bg-transparent text-body-2 text-fg-primary outline-none placeholder:text-fg-tertiary"
        />
        {value && (
          <Button
            variant="ghost"
            size="icon"
            aria-label="검색어 지우기"
            onMouseDown={(event) => event.preventDefault()}
            onClick={clearValue}
          >
            <CloseIcon aria-hidden className="size-4" />
          </Button>
        )}
      </div>
      {isHistoryVisible && (
        <SearchHistory
          id={listId}
          keywords={keywords}
          activeIndex={activeIndex}
          onSelect={search}
          onRemove={removeHistory}
        />
      )}
    </form>
  );
}
