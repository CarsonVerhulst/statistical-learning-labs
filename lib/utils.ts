import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function fmt(x: number, digits = 3) {
  if (!Number.isFinite(x)) return "—";
  if (Math.abs(x) >= 1000 || (x !== 0 && Math.abs(x) < 0.001)) return x.toExponential(2);
  return x.toFixed(digits);
}
