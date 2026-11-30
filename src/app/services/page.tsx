import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { btnSun, btnTeal, display, PageHero, Pending } from "@/components/ui-bits";
import { PHOTOS, SERVICE_QUESTIONS, SERVICES } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Service Components" };

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Service components" title={<>A pillar. <span className="text-sun">And a partnership.</span></>} photo={PHOTOS.skyline}>
        For each service: what it is, who it is for, what you need, and what happens after you apply.
      </PageHero>
      {SERVICES.map((s, n) => {
        const dark = n === 0;
        return (
          <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`} className={dark ? "on-dark scroll-mt-0 bg-teal-900 py-28 text-white" : "scroll-mt-0 bg-sun py-28 text-teal-900"}>
            <div className="mx-auto grid max-w-[90rem] items-start gap-14 px-5 sm:px-10 lg:grid-cols-[1fr_1.1fr]">
              <div className="lg:sticky lg:top-32">
                {/* the name, cut out of a photograph of Kigali */}
                <h2 id={`${s.slug}-title`} className={cn(display, "text-[clamp(4rem,8.6vw,8rem)]")}>
                  <span className="block bg-cover bg-center bg-clip-text text-transparent" style={{ backgroundImage: dark ? `linear-gradient(rgb(255 236 0 / .6), rgb(255 236 0 / .35)), url("${PHOTOS.skyline}")` : `linear-gradient(rgb(2 51 65 / .55), rgb(2 51 65 / .55)), url("${PHOTOS.aerial}")` }}>{s.word.toUpperCase()}</span>
                  <span className="block text-[0.42em]">{s.name.split(" ")[1]}</span>
                </h2>
                <p className="mt-5 text-lg opacity-80"><em lang="rw">{s.word}</em> is Kinyarwanda for “{s.meaning}”.</p>
                <Link href="/#book" className={cn(dark ? btnSun : btnTeal, "mt-8")}>Ask us about it <ArrowUpRight aria-hidden="true" className="size-5" /></Link>
              </div>
              <ol>
                {SERVICE_QUESTIONS.map((q, i) => (
                  <li key={q} className="reveal grid grid-cols-[auto_1fr] gap-x-6 border-t-2 border-current/25 py-9 sm:gap-x-10">
                    <span aria-hidden="true" className="font-display text-6xl font-extrabold leading-none text-transparent [-webkit-text-stroke:2px_currentColor] sm:text-7xl" style={{ WebkitTextStrokeColor: dark ? "#ffec00" : "#023341" }}>{i + 1}</span>
                    <div>
                      <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">{q}</h3>
                      <p className="mt-4"><Pending>the official {s.name} answer</Pending></p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        );
      })}
    </>
  );
}
