import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-sun-200 bg-sun-50 px-2.5 py-1 text-xs font-semibold text-ink-800",
        className
      )}
      {...props}
    />
  );
}
