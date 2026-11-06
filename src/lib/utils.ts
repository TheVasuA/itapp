import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge conditional class names and resolve conflicting Tailwind utilities.
 * Combines `clsx` (conditional join) with `tailwind-merge` (dedupe/override).
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
