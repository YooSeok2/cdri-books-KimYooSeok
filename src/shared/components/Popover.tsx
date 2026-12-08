"use client";

import { useEffect, useEffectEvent, useRef, type ReactNode } from "react";
import CloseIcon from "@/assets/icons/close.svg";
import Button from "@/shared/components/Button";

type PopoverProps = {
  open: boolean;
  onClose: () => void;
  trigger: ReactNode;
  label: string;
  children: ReactNode;
};

export default function Popover({
  open,
  onClose,
  trigger,
  label,
  children,
}: PopoverProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const closeAndFocusTrigger = () => {
    onClose();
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
    if (event.key === "Escape") closeAndFocusTrigger();
  });

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    if (panel && !panel.contains(document.activeElement)) panel.focus();

    const onPointerDown = (event: PointerEvent) => handlePointerDown(event);
    const onKeyDown = (event: KeyboardEvent) => handleKeyDown(event);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      {trigger}
      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label={label}
          tabIndex={-1}
          className="absolute top-full right-0 z-50 mt-2 w-90 rounded-xl bg-surface p-6 shadow-popover outline-none"
        >
          <Button
            variant="ghost"
            size="icon"
            aria-label="닫기"
            className="absolute top-3 right-3"
            onClick={closeAndFocusTrigger}
          >
            <CloseIcon aria-hidden />
          </Button>
          {children}
        </div>
      )}
    </div>
  );
}
