"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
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
      <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-4 py-3 sm:px-5">
          <Link className="flex items-center gap-2.5" href="/">
            <span className="grid h-9 w-9 place-items-center rounded-md border border-ink-900 bg-ink-950 text-lg font-semibold text-white shadow-sm">
              M
            </span>
            <span className="text-lg font-semibold tracking-tight text-ink-950">MeritScout</span>
          </Link>
          <nav className="ml-auto flex items-center gap-1 rounded-lg border border-ink-100 bg-ink-50 p-1">
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-white hover:text-ink-950",
                    active && "bg-white text-ink-950 shadow-sm"
                  )}
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="hidden items-center gap-2 rounded-md border border-ink-100 bg-ink-50 px-3 py-2 text-xs font-medium text-ink-600 lg:flex">
            <Search className="h-3.5 w-3.5" />
            Recruiter Demo
          </div>
        </div>
      </header>
      <main className="page-fade mx-auto w-full max-w-[1240px] px-4 py-6 sm:px-5 sm:py-8">{children}</main>
    </div>
  );
}
