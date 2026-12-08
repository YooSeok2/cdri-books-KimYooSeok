"use client";

import {
  useEffect,
  useId,
  useRef,
  type MouseEvent,
  type ReactNode,
} from "react";
import CloseIcon from "@/assets/icons/close.svg";
import Button from "@/shared/components/Button";
import Txt from "@/shared/components/Txt";
import { focusAutofocusTarget } from "@/utils/common/focus";

type BottomSheetProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

export default function BottomSheet({
  open,
  onClose,
  title,
  children,
}: BottomSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      focusAutofocusTarget(dialog);
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={handleBackdropClick}
      className="fixed inset-x-0 top-auto bottom-0 m-0 max-h-dvh w-full max-w-none animate-sheet-up overflow-y-auto rounded-t-sheet bg-surface p-0 text-fg-primary backdrop:animate-fade-in backdrop:bg-dim"
    >
      <div className="px-5 pt-3 pb-safe">
        <div
          aria-hidden
          className="mx-auto h-1 w-9 rounded-full bg-line-strong"
        />
        <div className="mt-4 flex items-center justify-between">
          <Txt as="h2" id={titleId} typography="title-3">
            {title}
          </Txt>
          <Button
            variant="ghost"
            size="icon"
            aria-label="닫기"
            onClick={onClose}
          >
            <CloseIcon aria-hidden />
          </Button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </dialog>
  );
}
