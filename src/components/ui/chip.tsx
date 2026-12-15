import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "muted" | "accent";
}

export function Chip({ className, variant = "default", ...props }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] leading-none font-medium",
        variant === "default" && "bg-surface text-fg-muted ring-1 ring-border",
        variant === "muted" && "bg-bg-muted text-fg-muted",
        variant === "accent" && "bg-accent/10 text-accent-ink ring-1 ring-accent/20",
        className
      )}
      {...props}
    />
  );
}
