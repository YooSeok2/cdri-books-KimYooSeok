const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export const scrollToAndFocus = (element: HTMLElement | null) => {
  if (!element) return;

  const prefersReducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
  element.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start",
  });
  element.focus({ preventScroll: true });
};
