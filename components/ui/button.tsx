import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-55",
        variant === "primary" && "border border-sun-500 bg-sun-400 text-ink-950 shadow-sm hover:bg-sun-300",
        variant === "secondary" && "border border-ink-200 bg-white text-ink-900 hover:bg-sun-50",
        variant === "ghost" && "text-ink-700 hover:bg-ink-50 hover:text-ink-950",
        variant === "danger" && "border border-coral-500 bg-coral-50 text-coral-500 hover:bg-white",
        className
      )}
      {...props}
    />
  );
}
