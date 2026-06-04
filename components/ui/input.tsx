import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-lg border border-ink-200 bg-white px-3 py-2 text-sm text-ink-900 outline-none ring-offset-white transition focus:border-sun-400 focus:ring-4 focus:ring-sun-100",
        className
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-40 w-full resize-y rounded-lg border border-ink-200 bg-white px-3 py-2 text-sm leading-6 text-ink-900 outline-none ring-offset-white transition focus:border-sun-400 focus:ring-4 focus:ring-sun-100",
        className
      )}
      {...props}
    />
  );
}
