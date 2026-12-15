import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Inline style for the `.rise` entrance animation: items with a higher index enter later. */
export function rise(i: number): React.CSSProperties {
  return { "--i": i } as React.CSSProperties;
}
