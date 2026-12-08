import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const TYPOGRAPHY_TOKENS = [
  "title-1",
  "title-2",
  "title-3",
  "body-1",
  "body-2",
  "body-3",
  "caption",
];

const twMerge = extendTailwindMerge({
  extend: { theme: { text: TYPOGRAPHY_TOKENS } },
});

export const cn = (...classes: ClassValue[]) => twMerge(clsx(classes));
