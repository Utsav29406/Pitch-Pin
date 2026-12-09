"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/turfs", label: "Explore turfs", match: (p: string) => p.startsWith("/turf") },
  { href: "/bookings", label: "My bookings", match: (p: string) => p.startsWith("/bookings") || p.startsWith("/checkout") },
  { href: "/partner", label: "For turf owners", match: (p: string) => p.startsWith("/partner") || p.startsWith("/owner") },
];

const track = "relative hidden items-center gap-0.5 rounded-full bg-night/5 p-1 lg:flex";
const linkClass = "relative z-10 rounded-full px-4 py-2 text-sm font-semibold transition-colors";

/** Same links with no highlight, shown while the current page is being worked out. */
export function MainLinksFallback() {
  return (
    <nav aria-label="Main" className={track}>
      {links.map(({ href, label }) => (
        <Link key={href} href={href} className={cn(linkClass, "text-muted-foreground hover:text-foreground")}>
          {label}
        </Link>
      ))}
    </nav>
  );
}

/** Desktop navbar links in a track; a white highlight slides to the current page. */
export function MainLinks() {
  const pathname = usePathname();
  const current = links.findIndex((l) => l.match(pathname));
  const refs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [box, setBox] = useState<{ left: number; width: number } | null>(null);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const measure = () => {
      const a = refs.current[current];
      setBox(a ? { left: a.offsetLeft, width: a.offsetWidth } : null);
    };
    measure();
    // Turn the slide on only after the first placement, so it doesn't fly in on load.
    const t = requestAnimationFrame(() => setReady(true));
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => {
      cancelAnimationFrame(t);
      window.removeEventListener("resize", measure);
    };
  }, [current]);

  return (
    <nav aria-label="Main" className={track}>
      {box && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-1 rounded-full bg-card shadow-[0_2px_8px_rgb(15_36_24/.14)]",
            ready && "transition-[left,width] duration-500 ease-[cubic-bezier(.3,1.4,.5,1)] motion-reduce:transition-none",
          )}
          style={{ left: box.left, width: box.width }}
        />
      )}
      {links.map(({ href, label }, i) => {
        const active = i === current;
        return (
          <Link
            key={href}
            href={href}
            ref={(el) => {
              refs.current[i] = el;
            }}
            aria-current={active ? "page" : undefined}
            className={cn(
              linkClass,
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              active && !box && "bg-card",
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
