"use client";

/* eslint-disable @next/next/no-img-element */
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PRODUCTS } from "@/lib/content";

/** Products as an oversized index; on a mouse, the picture trails the cursor. */
export function ProductIndex() {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 28 });
  const sy = useSpring(y, { stiffness: 240, damping: 28 });
  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(Math.max(e.clientX - r.left, r.width * 0.8));
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ul className="border-t-2 border-teal-900">
        {PRODUCTS.map((p, i) => (
          <li key={p.name} className="border-b-2 border-teal-900">
            <Link
              href="/our-projects"
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                if (active === null) { sx.jump(x.get()); sy.jump(y.get()); }
                setActive(i);
              }}
              className="group grid gap-4 py-8 transition-colors hover:bg-teal-900 hover:text-white md:grid-cols-[1fr_auto] md:items-center md:px-6 md:py-12"
            >
              <img src={p.image} alt="" loading="lazy" className="facet h-44 w-full object-cover [@media(hover:hover)]:lg:hidden" />
              <span className="lg:max-w-[68%]">
                <span className="block font-display text-[clamp(1.9rem,4.6vw,4rem)] font-extrabold leading-[1.02] tracking-tight">{p.name}</span>
                <span className="mt-3 block max-w-xl opacity-70">{p.purpose}</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="size-12 transition-transform duration-300 group-hover:rotate-45 group-hover:text-sun" />
            </Link>
          </li>
        ))}
      </ul>
      <motion.div aria-hidden="true" style={{ left: sx, top: sy }} animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.7 : 1, rotate: active ? 5 : -5 }} className="pointer-events-none absolute z-10 hidden h-44 w-64 -translate-x-1/2 -translate-y-1/2 lg:block">
        {PRODUCTS.map((p, i) => (
          <img key={p.name} src={p.image} alt="" loading="lazy" className="facet absolute inset-0 size-full object-cover shadow-2xl transition-opacity duration-200" style={{ opacity: active === i ? 1 : 0 }} />
        ))}
      </motion.div>
    </div>
  );
}
