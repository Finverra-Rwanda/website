"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { PHOTOS } from "@/lib/content";
import { cn } from "@/lib/utils";
import { btnSun, btnTeal, display, Pending } from "./ui-bits";

/** INKINGI means "pillar": one photograph rises as three columns. */
function Pillar({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const heights = [62, 100, 80];
  const top = useTransform(progress, [index * 0.12, 0.7 + index * 0.12], [96, 100 - heights[index]]);
  const clipPath = useTransform(top, (t) => `polygon(0 ${t + 7}%, 100% ${t}%, 100% 100%, 0 100%)`);
  return (
    <motion.div style={{ clipPath }} className="relative h-full overflow-hidden">
      {/* each column shows its own third of the same picture */}
      <div className="absolute inset-y-0 w-[320%] bg-cover bg-center" style={{ left: `${index * -110}%`, backgroundImage: `url("${PHOTOS.skyline}")` }} />
    </motion.div>
  );
}

function Inkingi() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "center 0.5"] });
  const full = useTransform(scrollYProgress, () => 1);
  const progress = still ? full : scrollYProgress;
  return (
    <div ref={ref} className="on-dark relative overflow-hidden bg-teal-900 text-white">
      <div className="mx-auto grid max-w-[90rem] items-end gap-10 px-5 pt-24 sm:px-10 lg:grid-cols-2">
        <div className="pb-4 lg:pb-24">
          <p className="text-lg text-white/70"><em lang="rw">Inkingi</em>, a pillar.</p>
          <h3 className={cn(display, "mt-3 text-[clamp(4rem,10vw,9rem)] text-sun")}>INKINGI<span className="block text-[0.42em] text-white">Facility</span></h3>
          <p className="mt-8"><Pending>what the INKINGI Facility offers</Pending></p>
          <Link href="/services#inkingi" className={cn(btnSun, "mt-8")}>Who can apply and how <ArrowUpRight aria-hidden="true" className="size-5" /></Link>
        </div>
        <div aria-hidden="true" className="grid h-[22rem] grid-cols-3 gap-3 sm:h-[34rem]">
          {[0, 1, 2].map((i) => <Pillar key={i} index={i} progress={progress} />)}
        </div>
      </div>
    </div>
  );
}

/** HAMWE means "together": two halves of one photograph close up as you scroll. */
function Hamwe() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "center 0.55"] });
  const left = useTransform(scrollYProgress, [0, 1], ["-34%", "0%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["34%", "0%"]);
  const photo = { backgroundImage: `url("${PHOTOS.aerial}")` };
  return (
    <div ref={ref} className="overflow-hidden bg-sun text-teal-900">
      <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-24 sm:px-10 lg:grid-cols-[1.15fr_1fr]">
        <div aria-hidden="true" className="relative order-2 h-72 sm:h-[30rem] lg:order-1">
          <motion.div style={{ ...photo, x: still ? 0 : left }} className="absolute inset-0 bg-cover bg-center [clip-path:polygon(0_0,60%_0,41%_100%,0_100%)]" />
          <motion.div style={{ ...photo, x: still ? 0 : right }} className="absolute inset-0 bg-cover bg-center [clip-path:polygon(61.2%_0,100%_0,100%_100%,42.2%_100%)]" />
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-lg"><em lang="rw">Hamwe</em>, together.</p>
          <h3 className={cn(display, "mt-3 text-[clamp(4rem,10vw,9rem)]")}>HAMWE<span className="block text-[0.42em]">Cooperation</span></h3>
          <p className="mt-8"><Pending>what the HAMWE Cooperation offers</Pending></p>
          <Link href="/services#hamwe" className={cn(btnTeal, "mt-8")}>Who can apply and how <ArrowUpRight aria-hidden="true" className="size-5" /></Link>
        </div>
      </div>
    </div>
  );
}

export function ServicesStory() {
  return (
    <section aria-label="Our service components">
      <h2 className="sr-only">Service components</h2>
      <Inkingi />
      <Hamwe />
    </section>
  );
}
