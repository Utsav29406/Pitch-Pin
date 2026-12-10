"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { TurfPhoto } from "@/components/turf-photo";
import { hourLabel, rupees } from "@/lib/format";
import type { Sport } from "@/lib/types";
import { cn } from "@/lib/utils";

export type HourTurf = { slug: string; name: string; area: string; sport: Sport; photo: string | null; from: number | null };
export type FreeHour = { hour: number; turfs: HourTurf[] };

/**
 * Android home ("Floodlit tonight"): greeting, search and the next hours with how many turfs are
 * free at each. Tapping an hour shows those turfs as a 2-column grid.
 */
export function AndroidTonight({
  greeting,
  total,
  day,
  date,
  hours,
}: {
  greeting: string;
  total: number;
  day: "today" | "tomorrow";
  date: string;
  hours: FreeHour[];
}) {
  const [pick, setPick] = useState(0);
  const cur = hours[pick];
  return (
    <>
      <section className="hero-night relative -mt-[66px] overflow-hidden rounded-b-[28px] pt-[66px] text-[#f2f6ee]">
        <div className="hero-lamp hero-lamp-l" aria-hidden="true" />
        <div className="hero-lamp hero-lamp-r" aria-hidden="true" />
        <div className="relative z-[3] flex flex-col gap-4 pt-5 pb-6">
          <h1 className="px-4 text-[28px] leading-[1.1] font-semibold">
            {greeting}
            <br />
            {total > 0 ? (
              <>
                Lights are on at <em className="text-gold-light">{total} {total === 1 ? "turf" : "turfs"}</em>
                {day === "tomorrow" ? " tomorrow." : "."}
              </>
            ) : (
              "Find your next game."
            )}
          </h1>
          <form action="/turfs" role="search" className="mx-4 flex h-13 items-center gap-3 rounded-full border border-white/20 bg-white/12 px-5">
            <Search className="size-5 shrink-0 text-[#d6e2d9]" aria-hidden="true" />
            <input
              name="q"
              type="search"
              enterKeyHint="search"
              placeholder="Search turf or area"
              aria-label="Search turf or area"
              className="h-full min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-[#d6e2d9]"
            />
          </form>
          {hours.length > 0 && (
            <div role="group" aria-label="Free turfs by hour" className="no-scrollbar flex gap-2 overflow-x-auto px-4">
              {hours.map((h, i) => (
                <button
                  key={h.hour}
                  type="button"
                  aria-pressed={i === pick}
                  onClick={() => setPick(i)}
                  className={cn(
                    "flex w-[76px] shrink-0 flex-col items-center rounded-2xl border py-2.5 leading-tight tabular transition-colors",
                    i === pick ? "border-gold-light bg-gold-light text-night" : "border-white/15 bg-white/8 text-[#f2f6ee]",
                  )}
                >
                  <b className="text-base">{hourLabel(h.hour)}</b>
                  <small className={cn("text-xs", i === pick ? "text-[#5c4410]" : "text-[#b9cbbf]")}>{h.turfs.length} free</small>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {cur && (
        <section className="flex flex-col gap-3 px-4" aria-live="polite">
          <div className="flex items-center justify-between">
            <h2 className="font-sans text-[17px] font-bold">
              Free at {hourLabel(cur.hour)}
              {day === "tomorrow" ? " tomorrow" : ""}
            </h2>
            <Link href={`/turfs?date=${date}`} className="-my-3 -mr-2 inline-flex h-11 items-center px-2 text-sm font-semibold text-primary">
              See all
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-2.5">
            {cur.turfs.slice(0, 8).map((t) => (
              <li key={t.slug}>
                <Link href={`/turf/${t.slug}?date=${date}&hour=${cur.hour}`} className="flex h-full flex-col overflow-hidden rounded-[18px] bg-card">
                  <TurfPhoto src={t.photo} alt="" sport={t.sport} className="h-[84px] w-full" />
                  <span className="flex flex-1 flex-col items-start gap-0.5 px-3 pt-2 pb-3">
                    <b className="line-clamp-2 text-sm leading-snug">{t.name}</b>
                    <small className="text-xs text-muted-foreground">{t.area}</small>
                    <span className="mt-1.5 rounded-lg bg-[#e6f1e9] px-2 py-0.5 text-xs font-bold whitespace-nowrap text-primary tabular">
                      {hourLabel(cur.hour)}
                      {t.from != null && ` · ${rupees(t.from)}`}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
