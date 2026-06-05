import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-4 focus:ring-ink-100 disabled:cursor-not-allowed disabled:opacity-55",
        variant === "primary" && "border border-ink-950 bg-ink-950 text-white shadow-sm hover:bg-ink-800",
        variant === "secondary" && "border border-ink-200 bg-white text-ink-900 hover:border-ink-300 hover:bg-ink-50",
        variant === "ghost" && "text-ink-700 hover:bg-ink-50 hover:text-ink-950",
        variant === "danger" && "border border-coral-500 bg-coral-50 text-coral-500 hover:bg-white",
        className
      )}
      {...props}
    />
  );
}
