"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import CountUp from "@/components/reactbits/CountUp";
import { IMPACT } from "@/lib/content";
import { cn } from "@/lib/utils";
import { MatchNetwork } from "./match-network";
import { RollLink, wrap } from "./ui-bits";

const HeroShader = dynamic(() => import("./hero-shader"), { ssr: false });

const subscribeMotion = (changed: () => void) => {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
};
// The shader adds about 700 KB and follows a mouse, so it only loads on desktops with WebGPU.
// Phones, data-saver and reduced-motion visitors keep the green CSS glass.
const canAnimate = () =>
  "gpu" in navigator &&
  !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData &&
  window.matchMedia("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;

const WORDS = ["projects.", "founders.", "businesses.", "ideas."];

function ChangingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      <span className="sr-only">projects.</span>
      <span aria-hidden="true" className="relative inline-block align-baseline">
        <AnimatePresence mode="wait" initial={false}>
          <motion.em
            key={WORDS[i]}
            initial={{ opacity: 0, y: "0.5em", filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: "-0.5em", filter: "blur(8px)" }}
            transition={{ duration: 0.35 }}
            className="inline-block pr-1 font-serif text-[1.3em] font-normal italic leading-none text-leaf"
          >
            {WORDS[i]}
          </motion.em>
        </AnimatePresence>
        {/* hand-drawn stroke under the changing word */}
        <svg viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-2.5 w-full">
          <motion.path d="M3 8 C 50 2, 110 2, 197 6" fill="none" stroke="#f2d900" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1, duration: 0.9 }} />
        </svg>
      </span>
    </>
  );
}

export function Hero() {
  const animate = useSyncExternalStore(subscribeMotion, canAnimate, () => false);
  const [failed, setFailed] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <section className="flutes relative flex min-h-svh flex-col overflow-hidden">
        {animate && !failed && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <HeroShader onUnavailable={() => setFailed(true)} />
          </div>
        )}
        {/* a soft white light behind the words keeps them easy to read over the moving colour */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_24%_48%,rgba(255,255,255,0.82),transparent_72%)]" />

        <div className={cn(wrap, "relative z-10 grid flex-1 items-center gap-12 pb-5 pt-24 lg:grid-cols-[1.08fr_1fr]")}>
          <div>
            <p className="rise flex items-center gap-3 text-[0.8125rem] font-semibold text-leaf">
              <span aria-hidden="true" className="h-1 w-8 rounded-full bg-sun" />FINVERRA Rwanda Ltd · Investment facilitation
            </p>
            <h1 className="mt-6 text-brand">
              <span className="rise block text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.035em] [animation-delay:.1s] sm:text-[3rem]">
                Finance with{" "}
                <span className="relative inline-block">
                  {/* a yellow highlighter swipe behind the motto's key word */}
                  <span aria-hidden="true" className="swipe absolute inset-x-[-0.06em] bottom-[0.06em] h-[0.3em] -skew-x-12 rounded-sm bg-sun" />
                  <em className="text-gradient relative font-serif text-[1.22em] font-normal italic leading-none tracking-[-0.01em]">Trust.</em>
                </span>
              </span>
              <span className="rise mt-4 block text-[1.3125rem] font-normal leading-[1.5] tracking-[-0.015em] text-[#1f3a43] [animation-delay:.22s] sm:text-[1.625rem]">
                Where serious investors<br className="hidden sm:block" /> meet promising <ChangingWord />
              </span>
            </h1>
            <p className="rise mt-6 max-w-[30rem] text-[0.96875rem] leading-[1.75] text-[#2c454e] [animation-delay:.34s]">
              We help innovative and impactful Rwandan businesses access funding and professional support, and give verified investors reviewed opportunities to explore.
            </p>
            <div className="rise mt-8 flex flex-wrap items-center gap-3 [animation-delay:.46s]">
              <RollLink href="/join#entrepreneur">I need funding</RollLink>
              <RollLink href="/join#investor" look="light">I want to invest</RollLink>
            </div>
            <Link href="/our-projects#summit" className="rise mt-5 inline-flex min-h-11 items-center gap-2.5 text-[0.8125rem] text-brand [animation-delay:.56s]">
              <span aria-hidden="true" className="size-2 rounded-full bg-sun ring-4 ring-sun/30" />
              <span><strong className="font-semibold">CEO’s Summit</strong> returns every May</span>
              <span className="font-semibold text-leaf underline underline-offset-4">Find out more</span>
            </Link>
          </div>
          <MatchNetwork className="rise mb-6 max-w-[23.75rem] [animation-delay:.3s] lg:mb-0 lg:max-w-[31.25rem]" />
        </div>

        <dl aria-label="Our impact" className={cn(wrap, "relative z-10 grid grid-cols-2 gap-y-4 pb-6 lg:grid-cols-4")}>
          {IMPACT.map((s) => (
            <div key={s.label} className="relative flex items-baseline gap-3 border-t border-brand/20 pr-4 pt-4 before:absolute before:-top-[2px] before:left-0 before:h-1 before:w-10 before:rounded-full before:bg-sun max-lg:flex-col max-lg:gap-0">
              <dd className="order-1 text-[1.875rem] font-semibold tracking-tight text-brand">
                <span className="sr-only">{s.value} or more</span>
                <span aria-hidden="true"><CountUp to={s.value} duration={1.6} /><span className="text-leaf">+</span></span>
              </dd>
              <dt className="order-2 text-[0.78125rem] leading-snug text-[#2c454e]">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>
    </MotionConfig>
  );
}
