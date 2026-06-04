"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { RotateCcw, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/scout", label: "Scout" },
  { href: "/talent", label: "Talent" },
  { href: "/projects", label: "Projects" },
  { href: "/shortlist", label: "Shortlist" }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-ink-100/80 bg-white/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-4 py-3 sm:px-5">
          <Link className="flex items-center gap-2.5" href="/">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-sun-500 bg-sun-400 text-lg font-semibold text-ink-950 shadow-sm">
              M
            </span>
            <span className="text-lg font-semibold tracking-tight text-ink-950">Merit Scout</span>
          </Link>
          <nav className="ml-auto flex items-center gap-1 rounded-xl border border-ink-100 bg-white/95 p-1">
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium text-ink-700 transition-colors hover:bg-sun-50 hover:text-ink-900",
                    active && "bg-sun-100 text-ink-950"
                  )}
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="hidden items-center gap-2 rounded-xl border border-ink-100 bg-ink-50 px-3 py-2 text-xs font-medium text-ink-600 lg:flex">
            <Search className="h-3.5 w-3.5" />
            Recruiter Demo
          </div>
        </div>
      </header>
      <main className="page-fade mx-auto w-full max-w-[1240px] px-4 py-6 sm:px-5 sm:py-8">{children}</main>
      <button
        className="fixed bottom-4 right-4 z-40 hidden rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-800 shadow-merit md:inline-flex"
        onClick={() => window.dispatchEvent(new Event("merit-scout-reset"))}
        type="button"
      >
        <RotateCcw className="mr-2 h-4 w-4" />
        Reset Demo
      </button>
    </div>
  );
}
