"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const W = 1000;
const H = 430;
const HIGH = 188;
const LOW = 242;

/** Steps along one flowing line that draws itself on scroll. Becomes a vertical line on small screens. */
export function WavePath({ items }: { items: { title: string; text: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "center 0.52"] });
  const drawn = useTransform(scrollYProgress, (v) => (still ? 1 : v));

  const points = items.map((_, i) => ({ x: ((i + 0.5) * W) / items.length, y: i % 2 ? LOW : HIGH }));
  const all = [{ x: 0, y: LOW }, ...points, { x: W, y: items.length % 2 ? LOW : HIGH }];
  const d = all.slice(1).reduce((path, p, i) => {
    const from = all[i];
    const mid = (from.x + p.x) / 2;
    return `${path} C ${mid} ${from.y}, ${mid} ${p.y}, ${p.x} ${p.y}`;
  }, `M ${all[0].x} ${all[0].y}`);

  return (
    <div ref={ref}>
      <ol className="relative hidden lg:block" style={{ aspectRatio: `${W} / ${H}` }}>
        <li aria-hidden="true" className="absolute inset-0">
          <svg viewBox={`0 0 ${W} ${H}`} className="size-full">
            <defs>
              <linearGradient id="wave" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#023341" />
                <stop offset="1" stopColor="#22c08a" />
              </linearGradient>
            </defs>
            <path d={d} fill="none" stroke="#023341" strokeOpacity=".14" strokeWidth="2" strokeDasharray="3 7" />
            <motion.path d={d} fill="none" stroke="url(#wave)" strokeWidth="3.5" strokeLinecap="round" style={{ pathLength: drawn }} />
          </svg>
        </li>
        {items.map((s, i) => {
          const { x, y } = points[i];
          const above = y === HIGH;
          return (
            <li key={s.title}>
              <span aria-hidden="true" className="absolute grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[0.8125rem] font-bold text-brand shadow-[0_0_0_0.3125rem_#ffec00,0_0.625rem_1.25rem_-0.5rem_rgba(2,51,65,0.5)]" style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}>{i + 1}</span>
              <div className={cn("reveal absolute -translate-x-1/2 px-1 text-center", above ? "flex flex-col justify-end" : "")} style={{ left: `${(x / W) * 100}%`, width: `${135 / items.length}%`, ...(above ? { bottom: `${((H - y + 36) / H) * 100}%` } : { top: `${((y + 36) / H) * 100}%` }) }}>
                <h3 className="text-[0.90625rem] font-semibold leading-snug text-brand">{s.title}</h3>
                <p className="mt-1.5 text-[0.78125rem] leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <ol className="relative lg:hidden">
        <li aria-hidden="true" className="absolute bottom-4 left-[1.0625rem] top-4 w-[0.1875rem] rounded-full bg-[linear-gradient(180deg,#023341,#22c08a)]" />
        {items.map((s, i) => (
          <li key={s.title} className="reveal relative flex gap-4 pb-7 last:pb-0">
            <span aria-hidden="true" className="z-10 grid size-[2.3125rem] shrink-0 place-items-center rounded-full bg-white text-[0.8125rem] font-bold text-brand shadow-[0_0_0_0.25rem_#ffec00]">{i + 1}</span>
            <div className="pt-1.5">
              <h3 className="text-[0.96875rem] font-semibold text-brand">{s.title}</h3>
              <p className="mt-1 text-[0.84375rem] leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
