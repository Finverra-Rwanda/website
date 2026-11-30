import type { Metadata } from "next";
import Link from "next/link";
import { ShardStage } from "@/components/hero/shard-stage";
import { btnSun, display, textLink } from "@/components/ui-bits";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Kigali SMEs Club" };

export default function KigaliSmesClub() {
  return (
    <section className="on-dark relative overflow-hidden bg-teal-900 pb-24 pt-32 text-white">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-[90rem] items-center gap-8 px-5 sm:px-10 lg:min-h-[38rem] lg:grid-cols-2">
        <div>
          <p className="font-hand text-4xl text-sun">Coming Soon</p>
          <h1 className={cn(display, "mt-3 text-[clamp(3.5rem,8vw,7.5rem)]")}>Kigali SMEs Club</h1>
          <p className="mt-7 max-w-md text-lg text-white/75">More information about Kigali SMEs Club will be available soon.</p>
          <div className="mt-9 flex flex-wrap items-center gap-8">
            <Link href="/#book" className={btnSun}>Talk to us</Link>
            <Link href="/" className={textLink}>Back to home</Link>
          </div>
        </div>
        <ShardStage className="lg:h-[38rem]" />
      </div>
    </section>
  );
}
