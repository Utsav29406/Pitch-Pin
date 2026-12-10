"use client";

import { CalendarDays, Compass, House, Store } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Home", icon: House, match: (p: string) => p === "/" },
  { href: "/turfs", label: "Explore", icon: Compass, match: (p: string) => p.startsWith("/turf") },
  { href: "/bookings", label: "Bookings", icon: CalendarDays, match: (p: string) => p.startsWith("/bookings") || p.startsWith("/checkout") },
  // Profile lives in the top bar (avatar or Sign in), so it isn't repeated here.
  { href: "/partner", label: "Owners", icon: Store, match: (p: string) => p.startsWith("/partner") || p.startsWith("/owner") },
];

/** Phone-only tab bar. The green pill slides to the current tab. */
export function BottomNav() {
  const pathname = usePathname();
  const current = items.findIndex((i) => i.match(pathname));
  return (
    <nav
      aria-label="App"
      className="site-chrome tab-bar fixed inset-x-3 z-40 grid grid-cols-4 gap-1 glass-bar rounded-full p-1.5 lg:hidden"
      style={{ bottom: "max(12px, env(safe-area-inset-bottom))" }}
    >
      {current >= 0 && (
        <span
          aria-hidden="true"
          className="tab-pill pointer-events-none absolute inset-y-1.5 left-1.5 rounded-full bg-primary transition-transform duration-500 ease-[cubic-bezier(.25,1.08,.4,1)] motion-reduce:transition-none"
          style={{ width: "calc((100% - 24px) / 4)", transform: `translateX(calc(${current} * (100% + 4px)))` }}
        />
      )}
      {items.map(({ href, label, icon: Icon }, i) => {
        const active = i === current;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative z-10 flex flex-col items-center gap-0.5 rounded-full py-2 text-[11px] font-semibold transition-colors duration-300",
              active ? "text-white" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
