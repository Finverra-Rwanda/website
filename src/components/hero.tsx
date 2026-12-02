"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useEffect, useState } from "react";
import CountUp from "@/components/reactbits/CountUp";
import { IMPACT, PHOTOS } from "@/lib/content";
import { cn } from "@/lib/utils";
import { MatchNetwork } from "./match-network";
import { PhotoBackdrop, RollLink, wrap } from "./ui-bits";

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
            className="inline-block pr-1 font-serif text-[1.3em] font-normal italic leading-none text-[#9af0d0]"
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
  return (
    <MotionConfig reducedMotion="user">
      {/* a real photograph of Kigali under a deep teal tint; the words sit on the darkest part */}
      <section className="on-dark relative isolate flex min-h-svh flex-col overflow-hidden text-white">
        <PhotoBackdrop src={PHOTOS.skyline} position="50% 40%" />

        <div className={cn(wrap, "relative grid flex-1 items-center gap-12 pb-10 pt-32 lg:grid-cols-[1.1fr_1fr]")}>
          <div>
            <h1>
              <span className="rise block text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-[3.75rem]">
                Finance with{" "}
                <span className="relative inline-block">
                  {/* a yellow highlighter swipe behind the motto's key word */}
                  <span aria-hidden="true" className="swipe absolute inset-x-[-0.06em] bottom-[0.08em] h-[0.22em] -skew-x-12 rounded-sm bg-sun/80" />
                  <em className="text-gradient relative font-serif text-[1.2em] font-normal italic leading-none tracking-[-0.01em]">Trust.</em>
                </span>
              </span>
              <span className="rise mt-5 block text-[1.25rem] font-light leading-[1.45] tracking-[-0.015em] text-white/90 [animation-delay:.22s] sm:text-[1.625rem]">
                Where serious investors<br className="hidden sm:block" /> meet promising <ChangingWord />
              </span>
            </h1>
            <p className="rise mt-6 max-w-[28rem] text-[0.9375rem] leading-[1.75] text-white/75 [animation-delay:.34s]">
              We help innovative and impactful Rwandan businesses access funding and professional support, and give verified investors reviewed opportunities to explore.
            </p>
            <div className="rise mt-9 flex flex-wrap items-center gap-3 [animation-delay:.46s]">
              <RollLink href="/join#entrepreneur" look="sun">I need funding</RollLink>
              <RollLink href="/join#investor" look="light">I want to invest</RollLink>
            </div>
          </div>
          <MatchNetwork className="rise mb-6 max-w-[23.75rem] [animation-delay:.3s] lg:mb-0 lg:max-w-[30rem]" />
        </div>

        {/* our impact: a glass bar across the foot of the photograph */}
        <div className={cn(wrap, "relative pb-10")}>
          <dl aria-label="Our impact" className="rise grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] bg-white/12 ring-1 ring-white/15 backdrop-blur-xl [animation-delay:.55s] lg:grid-cols-4">
            {IMPACT.map((s) => (
              <div key={s.label} className="group relative flex flex-col bg-[#02303c]/55 px-6 py-5 transition-colors duration-500 hover:bg-[#02303c]/30 sm:px-7">
                <dd className="order-1 text-[2.25rem] font-semibold leading-none tracking-tight sm:text-[2.5rem]">
                  <span className="sr-only">{s.value} or more</span>
                  <span aria-hidden="true"><CountUp to={s.value} duration={1.6} /><span className="text-sun">+</span></span>
                </dd>
                <dt className="order-2 mt-2 text-[0.8125rem] leading-snug text-white/70">{s.label}</dt>
                <span aria-hidden="true" className="absolute inset-x-6 top-0 h-0.5 origin-left scale-x-0 rounded-full bg-sun transition-transform duration-500 group-hover:scale-x-100 sm:inset-x-7" />
              </div>
            ))}
          </dl>
        </div>
      </section>
    </MotionConfig>
  );
}
