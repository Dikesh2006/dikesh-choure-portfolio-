import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind CSS classes safely. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Check whether a configurable placeholder string still needs customization. */
export function isPlaceholderUrl(value: string): boolean {
  if (!value || value === "#") return true;
  const lower = value.toLowerCase();
  return (
    lower.includes("your-username") ||
    lower.includes("your-linkedin") ||
    lower.includes("your-email") ||
    lower.includes("example.com") ||
    lower.includes("placeholder")
  );
}
