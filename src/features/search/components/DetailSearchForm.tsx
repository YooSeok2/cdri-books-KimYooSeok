"use client";

import { useState, type FormEvent } from "react";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg";
import { MAX_QUERY_LENGTH } from "@/features/book/constants";
import type { SearchTarget } from "@/features/book/types";
import { DETAIL_SEARCH_OPTIONS } from "@/features/search/constants";
import Button from "@/shared/components/Button";

type DetailSearchFormProps = {
  initialTarget: SearchTarget;
  initialQuery: string;
  onSubmit: (query: string, target: SearchTarget) => void;
};

export default function DetailSearchForm({
  initialTarget,
  initialQuery,
  onSubmit,
}: DetailSearchFormProps) {
  const [target, setTarget] = useState(initialTarget);
  const [query, setQuery] = useState(initialQuery);

  const handleTargetChange = (value: string) => {
    const option = DETAIL_SEARCH_OPTIONS.find((item) => item.value === value);
    if (option) setTarget(option.value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(query, target);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <div className="relative w-25 shrink-0">
          <select
            aria-label="검색 조건"
            value={target}
            onChange={(event) => handleTargetChange(event.target.value)}
            className="h-9 w-full appearance-none border-b border-line bg-transparent pr-6 text-body-2 font-bold text-fg-primary outline-none focus-visible:border-primary"
          >
            {DETAIL_SEARCH_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <ChevronDownIcon
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-0 size-5 -translate-y-1/2 text-fg-tertiary"
          />
        </div>
        <input
          type="text"
          aria-label="상세 검색어"
          data-autofocus
          enterKeyHint="search"
          autoComplete="off"
          maxLength={MAX_QUERY_LENGTH}
          placeholder="검색어 입력"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-9 min-w-0 flex-1 border-b border-line bg-transparent text-body-2 text-fg-primary outline-none placeholder:text-fg-tertiary focus:border-primary"
        />
      </div>
      <Button type="submit" size="sm" className="h-9 w-full">
        검색하기
      </Button>
    </form>
  );
}
