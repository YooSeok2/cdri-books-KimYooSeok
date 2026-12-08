const AUTOFOCUS_SELECTOR = "[data-autofocus]";

export const focusAutofocusTarget = (container: ParentNode) => {
  const target = container.querySelector<HTMLElement>(AUTOFOCUS_SELECTOR);
  target?.focus();
  return target !== null;
};
