import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

export function Card({ children, className }: PropsWithChildren<{ className?: string }>) {
  return (
    <section className={cn("rounded-2xl border border-ink-100 bg-white/95 p-5 shadow-merit backdrop-blur-sm", className)}>
      {children}
    </section>
  );
}
