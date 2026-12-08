import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/utils/common/cn";

export const txtVariants = cva("", {
  variants: {
    typography: {
      "title-1": "text-title-1",
      "title-2": "text-title-2",
      "title-3": "text-title-3",
      "body-1": "text-body-1",
      "body-2": "text-body-2",
      "body-3": "text-body-3",
      caption: "text-caption",
    },
  },
  defaultVariants: {
    typography: "body-2",
  },
});

type TxtTag = "span" | "p" | "h1" | "h2" | "h3";

type TxtProps = HTMLAttributes<HTMLElement> &
  VariantProps<typeof txtVariants> & {
    as?: TxtTag;
  };

export default function Txt({
  as: Tag = "span",
  typography,
  className,
  ...props
}: TxtProps) {
  return (
    <Tag className={cn(txtVariants({ typography }), className)} {...props} />
  );
}
