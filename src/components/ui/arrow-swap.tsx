import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Arrow that slides out to the top right and a twin slides in from the bottom left
 * when the nearest `group` is hovered.
 */
export function ArrowSwap({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative inline-flex shrink-0 overflow-hidden", className)}
      style={{ width: size, height: size }}
    >
      <ArrowUpRight
        size={size}
        strokeWidth={1.75}
        className="transition-transform duration-500 ease-out-expo group-hover:translate-x-full group-hover:-translate-y-full"
      />
      <ArrowUpRight
        size={size}
        strokeWidth={1.75}
        className="absolute inset-0 -translate-x-full translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0"
      />
    </span>
  );
}
