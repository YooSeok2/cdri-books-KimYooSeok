"use client";

import {
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  type ReactNode,
} from "react";
import CloseIcon from "@/assets/icons/close.svg";
import Button from "@/shared/components/Button";
import Txt from "@/shared/components/Txt";
import { focusAutofocusTarget } from "@/utils/common/focus";

type PopoverProps = {
  open: boolean;
  onClose: () => void;
  trigger: ReactNode;
  title: string;
  children: ReactNode;
};

export default function Popover({
  open,
  onClose,
  trigger,
  title,
  children,
}: PopoverProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  const focusTriggerIfFocusLost = () => {
    if (document.activeElement !== document.body) return;
    const triggerElement = containerRef.current?.firstElementChild;
    if (triggerElement instanceof HTMLElement) triggerElement.focus();
  };

  const handlePointerDown = useEffectEvent((event: PointerEvent) => {
    const isInside =
      event.target instanceof Node &&
      containerRef.current?.contains(event.target);
    if (!isInside) onClose();
  });

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === "Escape") onClose();
  });

  const restoreFocus = useEffectEvent(focusTriggerIfFocusLost);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    if (panel && !focusAutofocusTarget(panel)) panel.focus();

    const onPointerDown = (event: PointerEvent) => handlePointerDown(event);
    const onKeyDown = (event: KeyboardEvent) => handleKeyDown(event);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      restoreFocus();
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      {trigger}
      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-labelledby={titleId}
          tabIndex={-1}
          className="absolute top-full right-0 z-50 mt-2 w-90 rounded-xl bg-surface px-6 pt-4 pb-6 shadow-popover outline-none"
        >
          <div className="flex items-center justify-between">
            <Txt as="h2" id={titleId} typography="title-3">
              {title}
            </Txt>
            <Button
              variant="ghost"
              size="icon"
              aria-label="닫기"
              className="-mr-2"
              onClick={onClose}
            >
              <CloseIcon aria-hidden />
            </Button>
          </div>
          <div className="mt-3">{children}</div>
        </div>
      )}
    </div>
  );
}
