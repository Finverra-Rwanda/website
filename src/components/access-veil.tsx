"use client";

import { Lock, LockOpen } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { btnSun, display } from "./ui-bits";

const LEVELS = [
  { name: "Public", price: "Open to everyone" },
  { name: "Free trial", price: "3 to 6 days after verification" },
  { name: "Full access", price: "Paid online via XENTI-PAY" },
];
const ROWS = [
  { level: 0, label: "Public project information" },
  { level: 0, label: "Sector and location" },
  { level: 1, label: "Selected project information" },
  { level: 1, label: "Projects matched to your interests" },
  { level: 2, label: "Detailed project information" },
  { level: 2, label: "Receipts and transaction history" },
];

/** Drag from Public to Full access and watch a project file come into focus. */
export function AccessVeil() {
  const [level, setLevel] = useState(0);
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <p aria-live="polite" className={cn(display, "text-[clamp(2.5rem,5vw,4rem)] text-sun")}>{LEVELS[level].name}</p>
        <p className="mt-2 text-lg text-white/75">{LEVELS[level].price}</p>
        <input type="range" min={0} max={2} step={1} value={level} onChange={(e) => setLevel(Number(e.target.value))} aria-label="Access level" aria-valuetext={LEVELS[level].name} className="mt-10 h-12 w-full cursor-pointer accent-[#ffec00]" />
        <div className="flex justify-between text-sm font-semibold">
          {LEVELS.map((l, i) => (
            <button key={l.name} type="button" onClick={() => setLevel(i)} className={cn("min-h-11", i === level ? "text-sun" : "text-white/55")}>{l.name}</button>
          ))}
        </div>
        <Link href="/join#investor" className={cn(btnSun, "mt-8")}>Become an investor</Link>
      </div>
      <ul aria-label="What each access level shows">
        {ROWS.map((r, i) => {
          const open = level >= r.level;
          return (
            <li key={r.label} className="flex items-center gap-4 border-b border-white/15 py-5">
              {open ? <LockOpen aria-hidden="true" className="size-5 shrink-0 text-sun" /> : <Lock aria-hidden="true" className="size-5 shrink-0 text-white/40" />}
              <div className="min-w-0 flex-1">
                <p className={cn("font-display text-xl font-bold transition", !open && "text-white/45")}>{r.label}<span className="sr-only">: {open ? "visible" : `needs ${LEVELS[r.level].name}`}</span></p>
                {/* illustrative bars only: no project data is ever placed behind the blur */}
                <span aria-hidden="true" className={cn("mt-2 block h-2.5 rounded-full transition-all duration-700", open ? "bg-sun/80" : "bg-white/25 blur-[5px]")} style={{ width: `${88 - ((i * 23) % 40)}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
