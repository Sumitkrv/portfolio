import type { ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

const variants = {
  default:
    "border-primary bg-primary text-primary-foreground hover:border-primary-hover hover:bg-primary-hover",
  outline:
    "border-line-strong bg-surface text-foreground hover:border-accent-strong hover:bg-muted",
  ghost:
    "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground",
};

const sizes = {
  default: "",
  large: "min-h-12 px-3 sm:px-4",
  icon: "size-11 px-0",
};

export function Button({
  className,
  variant = "default",
  size = "default",
  asChild,
  ...props
}: ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  asChild?: boolean;
}) {
  const Component = asChild ? Slot : "button";
  return (
    <Component
      data-slot="button"
      className={cn(
        "inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-control border px-3.5 text-sm font-bold transition-[background-color,border-color,color,transform] duration-150 disabled:pointer-events-none disabled:opacity-55 motion-reduce:transition-none [&_svg]:size-4 [&_svg]:shrink-0",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
