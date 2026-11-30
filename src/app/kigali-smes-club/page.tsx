import type { Metadata } from "next";
import { BlindsBand } from "@/components/blinds-panel";
import { ProductShowcase } from "@/components/sections";
import { Accent, RollLink, SectionHead, wrap } from "@/components/ui-bits";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Kigali SMEs Club" };

export default function KigaliSmesClub() {
  return (
    <>
      {/* the navbar is dark-on-light, so a white strip sits behind it above the dark band */}
      <div className="h-[5.5rem] bg-white" />
      <BlindsBand className="grid min-h-[max(30rem,70svh)] place-content-center py-20 text-center">
        <div className={wrap}>
          <p className="font-serif text-[2.125rem] italic text-[#9af0d0]">Coming Soon</p>
          <h1 className="mt-2 text-[2.375rem] font-semibold tracking-[-0.035em] sm:text-[3.25rem]">Kigali SMEs Club</h1>
          <p className="mx-auto mt-4 max-w-md text-[1rem] text-white/90">More information about Kigali SMEs Club will be available soon.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <RollLink href="/#book" look="sun">Talk to us</RollLink>
            <RollLink href="/join" look="light">Join FINVERRA</RollLink>
          </div>
        </div>
      </BlindsBand>
      <section className={cn(wrap, "overflow-hidden py-24")}>
        <SectionHead label="Meanwhile" title={<>What you can <Accent>join today</Accent></>} />
        <ProductShowcase />
      </section>
    </>
  );
}
