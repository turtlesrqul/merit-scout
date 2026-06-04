import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function clamp(value: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

export function normalizeToken(value: string) {
  return value.trim().toLowerCase().replace(/[^a-z0-9.+#\s/-]/g, "").replace(/\s+/g, " ");
}

export function unique<T>(items: T[]) {
  return Array.from(new Set(items));
}
