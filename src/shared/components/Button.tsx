import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/utils/common/cn";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg whitespace-nowrap transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        primary: "bg-primary-strong text-white hover:bg-primary-deep",
        secondary: "bg-surface-muted text-fg-secondary hover:bg-line",
        outline:
          "border border-line-strong bg-surface text-fg-tertiary hover:bg-surface-subtle hover:text-fg-secondary",
        ghost: "text-fg-tertiary hover:bg-surface-subtle hover:text-fg-primary",
      },
      size: {
        sm: "h-8 px-2.5 text-caption",
        md: "h-11 px-5 text-body-1",
        icon: "size-8",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

export default function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
