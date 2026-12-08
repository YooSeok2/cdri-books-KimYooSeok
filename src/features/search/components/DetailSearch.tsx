"use client";

import { useState } from "react";
import type { SearchTarget } from "@/features/book/types";
import DetailSearchForm from "@/features/search/components/DetailSearchForm";
import { DEFAULT_DETAIL_TARGET } from "@/features/search/constants";
import { useSearchNavigation } from "@/features/search/hooks/useSearchNavigation";
import { DESKTOP_MEDIA_QUERY, useMediaQuery } from "@/hooks/useMediaQuery";
import BottomSheet from "@/shared/components/BottomSheet";
import Button from "@/shared/components/Button";
import Popover from "@/shared/components/Popover";

const DETAIL_SEARCH_TITLE = "상세 검색";

type DetailSearchProps = {
  currentTarget?: SearchTarget;
  currentQuery: string;
};

export default function DetailSearch({
  currentTarget,
  currentQuery,
}: DetailSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isDesktop = useMediaQuery(DESKTOP_MEDIA_QUERY);
  const { runSearch } = useSearchNavigation();

  const close = () => setIsOpen(false);

  const handleSubmit = (query: string, target: SearchTarget) => {
    if (runSearch(query, target)) close();
  };

  const trigger = (
    <Button
      variant="outline"
      size="sm"
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      onClick={() => setIsOpen((open) => !open)}
    >
      상세검색
    </Button>
  );

  const form = isOpen && (
    <DetailSearchForm
      initialTarget={currentTarget ?? DEFAULT_DETAIL_TARGET}
      initialQuery={currentTarget ? currentQuery : ""}
      onSubmit={handleSubmit}
    />
  );

  if (isDesktop) {
    return (
      <Popover
        open={isOpen}
        onClose={close}
        trigger={trigger}
        title={DETAIL_SEARCH_TITLE}
      >
        {form}
      </Popover>
    );
  }

  return (
    <>
      {trigger}
      <BottomSheet open={isOpen} onClose={close} title={DETAIL_SEARCH_TITLE}>
        {form}
      </BottomSheet>
    </>
  );
}
