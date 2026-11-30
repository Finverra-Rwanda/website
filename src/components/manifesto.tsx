"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Fragment, useRef } from "react";
import { PHOTOS } from "@/lib/content";

const PARTS = ["We bring entrepreneurs", PHOTOS.skyline, "with projects worth backing together with investors", PHOTOS.aerial, "ready to grow them, right here in Rwanda."];
const TOKENS = PARTS.flatMap((p) => (p.startsWith("http") ? [p] : p.split(" ")));

function Token({ value, at, progress }: { value: string; at: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [at, at + 0.12], [0.14, 1]);
  if (value.startsWith("http"))
    return <motion.span aria-hidden="true" style={{ opacity, backgroundImage: `url("${value}")` }} className="facet mx-1 inline-block h-[0.82em] w-[1.9em] bg-teal-900 bg-cover bg-center align-baseline" />;
  return <motion.span style={{ opacity }}>{value}</motion.span>;
}

/** One sentence that lights up word by word as the visitor scrolls. */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });
  return (
    <p ref={ref} className="mx-auto max-w-5xl px-5 py-28 text-center font-display text-[clamp(2rem,5.2vw,4.25rem)] font-bold leading-[1.18] tracking-tight sm:py-40">
      {TOKENS.map((t, i) => (
        <Fragment key={i}><Token value={t} at={(i / TOKENS.length) * 0.88} progress={scrollYProgress} />{" "}</Fragment>
      ))}
    </p>
  );
}
