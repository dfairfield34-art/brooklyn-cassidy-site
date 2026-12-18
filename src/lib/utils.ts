import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

// shadcn's standard helper: merges Tailwind class names without conflicts.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
