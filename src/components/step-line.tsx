"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * Numbered step cards hung from one line that fills in as you scroll. Each card has the same
 * shape: a node on the line, a large italic numeral, the title and a short text.
 * Becomes a vertical line of cards on small screens.
 */
export function StepLine({ items }: { items: { title: string; text: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "center 0.5"] });
  const filled = useTransform(scrollYProgress, (v) => (still ? 1 : v));
  const edge = `${50 / items.length}%`;

  return (
    <div ref={ref}>
      <ol className="relative hidden gap-4 pt-2 lg:grid" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        <li aria-hidden="true" className="absolute top-[1.0625rem] h-[0.1875rem] rounded-full bg-brand/10" style={{ left: edge, right: edge }}>
          <motion.span className="block h-full origin-left rounded-full bg-[linear-gradient(90deg,#023341,#22c08a,#ffec00)]" style={{ scaleX: filled }} />
        </li>
        {items.map((s, i) => (
          <li key={s.title} className="reveal group relative flex flex-col items-center">
            <span aria-hidden="true" className="relative z-10 grid size-[1.875rem] place-items-center rounded-full bg-white shadow-[0_0_0_0.3125rem_rgba(255,236,0,0.35)] ring-2 ring-brand transition-transform duration-500 group-hover:scale-110">
              <span className="size-2.5 rounded-full bg-brand transition-colors duration-500 group-hover:bg-sun" />
            </span>
            <span aria-hidden="true" className="h-6 w-px bg-[linear-gradient(180deg,#023341,transparent)] opacity-30" />
            <div className="relative w-full flex-1 overflow-hidden rounded-[1.5rem] bg-white/80 p-5 text-left shadow-[0_1rem_2rem_-1.5rem_rgba(2,51,65,0.4)] ring-1 ring-brand/8 backdrop-blur transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_1.5rem_2.5rem_-1.5rem_rgba(2,51,65,0.5)]">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[linear-gradient(90deg,#22c08a,#ffec00)] transition-transform duration-500 group-hover:scale-x-100" />
              <em aria-hidden="true" className="text-gradient block font-serif text-[2.25rem] italic leading-none">{String(i + 1).padStart(2, "0")}</em>
              <h3 className="mt-3 text-[0.9375rem] font-semibold leading-snug text-brand">{s.title}</h3>
              <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <ol className="relative lg:hidden">
        <li aria-hidden="true" className="absolute bottom-6 left-[0.9375rem] top-6 w-[0.1875rem] rounded-full bg-[linear-gradient(180deg,#023341,#22c08a,#ffec00)]" />
        {items.map((s, i) => (
          <li key={s.title} className="reveal relative flex gap-4 pb-4 last:pb-0">
            <span aria-hidden="true" className="z-10 mt-5 grid size-[1.875rem] shrink-0 place-items-center rounded-full bg-white ring-2 ring-brand"><span className="size-2.5 rounded-full bg-brand" /></span>
            <div className="flex-1 rounded-[1.25rem] bg-white/85 p-4 shadow-[0_0.75rem_1.5rem_-1.25rem_rgba(2,51,65,0.45)] ring-1 ring-brand/8">
              <em aria-hidden="true" className="text-gradient font-serif text-[1.75rem] italic leading-none">{String(i + 1).padStart(2, "0")}</em>
              <h3 className="mt-1.5 text-[0.9375rem] font-semibold text-brand">{s.title}</h3>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
