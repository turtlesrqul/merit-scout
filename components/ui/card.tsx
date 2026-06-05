import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

export function Card({ children, className }: PropsWithChildren<{ className?: string }>) {
  return (
    <section className={cn("rounded-lg border border-ink-100 bg-white p-5 shadow-merit", className)}>
      {children}
    </section>
  );
}
