"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { JOURNEY } from "@/lib/content";
import { cn } from "@/lib/utils";

const STEP = 150;
const N = JOURNEY.length;
const X = (i: number) => (i % 2 ? 56 : 44);
// a switchback trail through one point per step
const TRAIL = JOURNEY.map((_, i) => {
  const y = i * STEP + STEP / 2;
  if (!i) return `M${X(0)} ${y}`;
  const py = y - STEP;
  return `C${X(i - 1)} ${py + STEP / 2} ${X(i)} ${y - STEP / 2} ${X(i)} ${y}`;
}).join(" ");

function Trail({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox={`0 0 100 ${N * STEP}`} preserveAspectRatio="none" className="absolute inset-0 size-full">
      <path d={TRAIL} fill="none" vectorEffect="non-scaling-stroke" className={className} />
    </svg>
  );
}

/** The seven-step process as a trail that draws itself while the visitor scrolls. */
export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.7"] });
  const clipPath = useTransform(scrollYProgress, (p) => `inset(0 0 ${still ? 0 : (1 - p) * 100}% 0)`);
  return (
    <div ref={ref} className="relative mx-auto max-w-5xl">
      <div className="absolute inset-0 hidden md:block">
        <Trail className="stroke-teal-900/20 [stroke-dasharray:2_9] [stroke-linecap:round] [stroke-width:4]" />
        <motion.div style={{ clipPath }} className="absolute inset-0"><Trail className="stroke-teal-900 [stroke-width:5]" /></motion.div>
      </div>
      <span aria-hidden="true" className="absolute bottom-16 left-8 top-16 w-1 bg-teal-900/20 md:hidden" />
      <ol>
        {JOURNEY.map((s, i) => (
          <li key={s.title} className="relative flex items-center" style={{ minHeight: STEP }}>
            <span aria-hidden="true" className="absolute left-0 grid size-16 place-items-center md:-translate-x-1/2" style={{ ["--x" as string]: `${X(i)}%` }} data-node="">
              <span className="tri absolute inset-0 bg-sun drop-shadow-lg" />
              <span className="relative mt-3 font-display text-xl font-extrabold text-teal-900">{i + 1}</span>
            </span>
            <div className={cn("reveal pl-24 md:w-1/2 md:pl-0", i % 2 ? "md:ml-auto md:pl-[13%]" : "md:pr-[13%] md:text-right")}>
              <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
