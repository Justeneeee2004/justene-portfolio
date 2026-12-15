import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "group inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-sans text-sm font-medium",
    "transition-[transform,background-color,box-shadow,color] duration-300 ease-out-expo active:scale-[0.98]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        primary: "bg-ink text-ink-fg shadow-card hover:shadow-lift",
        accent: "bg-accent text-white shadow-card hover:bg-accent-hover hover:shadow-lift",
        outline: "bg-surface/70 text-fg ring-1 ring-border-strong hover:bg-surface hover:shadow-card",
        ghost: "text-fg-muted hover:bg-bg-muted hover:text-fg",
        link: "rounded-none px-0 text-accent-ink underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        md: "h-11 px-5",
        lg: "h-12 px-6",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />;
  }
);
Button.displayName = "Button";

/**
 * Round icon well that sits flush inside the end of a pill button.
 * Moves slightly on hover. Give the button `pr-1.5` so the well hugs the edge.
 */
export function ButtonIcon({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "-mr-0.5 ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-current/15 transition-transform duration-300 ease-out-expo group-hover:-translate-y-px group-hover:translate-x-0.5",
        className
      )}
    >
      {children}
    </span>
  );
}

export { buttonVariants };
