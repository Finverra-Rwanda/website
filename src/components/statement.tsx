"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Fragment, useRef } from "react";
import { PHOTOS } from "@/lib/content";

const PARTS = ["We are reshaping Rwanda’s investment environment, helping innovative", PHOTOS.review, "and impactful businesses reach funding and professional support, and helping investors", PHOTOS.founder, "find the ones worth backing."];
const TOKENS = PARTS.flatMap((p) => (p.startsWith("http") ? [p] : p.split(" ")));

function Token({ value, at, progress, still }: { value: string; at: number; progress: MotionValue<number>; still: boolean }) {
  const lit = useTransform(progress, [at, at + 0.1], [0.18, 1]);
  const style = { opacity: still ? 1 : lit };
  if (value.startsWith("http"))
    return <motion.span aria-hidden="true" style={{ ...style, backgroundImage: `url("${value}")` }} className="mx-1 inline-block h-[1.05em] w-[2.5em] rounded-full bg-mint bg-cover bg-center align-[-0.18em]" />;
  return <motion.span style={style}>{value}</motion.span>;
}

/** One sentence about the company that fills in as the visitor scrolls. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const still = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "end 0.6"] });
  return (
    <p ref={ref} className="max-w-[56rem] text-[1.5rem] font-medium leading-[1.55] tracking-[-0.02em] text-brand sm:text-[2.0625rem]">
      {TOKENS.map((t, i) => (
        <Fragment key={i}><Token value={t} at={(i / TOKENS.length) * 0.9} progress={scrollYProgress} still={still} />{" "}</Fragment>
      ))}
    </p>
  );
}
