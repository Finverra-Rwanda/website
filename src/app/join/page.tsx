/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Metadata } from "next";
import { BellRing, Briefcase, CalendarDays, ChartLine, Check, FileSearch, FileText, LayoutGrid, SlidersHorizontal, type LucideIcon } from "lucide-react";
import { FaqSection } from "@/components/sections";
import { Accent, PageHero, rollPill, RollLabel, RollLink, SectionHead, wrap } from "@/components/ui-bits";
import { StepLine } from "@/components/step-line";
import { ACCOUNTS, JOURNEY, PHOTOS, accountUrl } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Join Now" };

/** One picture per dashboard feature, in the order of ACCOUNTS[].tools. */
const TOOL_ICONS: Record<string, LucideIcon[]> = {
  entrepreneur: [Briefcase, FileText, ChartLine, CalendarDays],
  investor: [SlidersHorizontal, LayoutGrid, FileSearch, BellRing],
};

export default function Join() {
  return (
    <>
      <PageHero label="Join now" title={<>One platform, <Accent>two clear paths.</Accent></>} image={PHOTOS.sunrise} actions={<><RollLink href="/join#entrepreneur" look="sun">I need funding</RollLink><RollLink href="/join#investor" look="light">I want to invest</RollLink></>}>
        Choose the account that fits your role. Each has its own registration, dashboard and permissions.
      </PageHero>

      {/* each account as a card: a photo header, then its dashboard drawn as a small window of feature tiles */}
      <div className={cn(wrap, "grid gap-6 py-20 lg:grid-cols-2")}>
        {ACCOUNTS.map((a, i) => (
          <section key={a.id} id={a.id} aria-labelledby={`${a.id}-title`} className="reveal flex scroll-mt-28 flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_1.5rem_3rem_-2rem_rgba(2,51,65,0.55)] ring-1 ring-brand/8">
            <div className="on-dark relative isolate px-7 pb-7 pt-24 text-white sm:px-9">
              <img src={a.image} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover" />
              <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(2,51,65,0.15),rgba(2,34,43,0.92))]" />
              <em className={cn("font-serif text-[1.375rem] italic", i ? "text-sun" : "text-[#9af0d0]")}>{a.tag}</em>
              <h2 id={`${a.id}-title`} className="text-[1.75rem] font-semibold leading-tight tracking-tight">{a.title} account</h2>
              <p className="mt-1.5 max-w-sm text-[0.875rem] text-white/80">{a.summary}</p>
            </div>
            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <h3 className="flex items-center gap-3 text-[1.375rem] font-semibold tracking-tight text-brand"><span aria-hidden="true" className="h-1 w-8 rounded-full bg-sun" />In your dashboard</h3>
              <div className="mt-5 overflow-hidden rounded-[1.5rem] bg-[linear-gradient(160deg,#f3fbf7,#eef8fb)] ring-1 ring-brand/8">
                <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-brand/8 px-4 py-2.5">
                  <span className="size-2.5 rounded-full bg-[#ff8a7a]" /><span className="size-2.5 rounded-full bg-sun" /><span className="size-2.5 rounded-full bg-[#22c08a]" />
                  <span className="ml-3 rounded-full bg-white px-3 py-0.5 text-[0.6875rem] text-muted-foreground">finverra.co/dashboard/{a.id}</span>
                </div>
                <ul className="grid gap-3 p-3 sm:grid-cols-2">
                  {a.tools.map((t, n) => {
                    const Icon = TOOL_ICONS[a.id][n] ?? Check;
                    return (
                      <li key={t} className="group flex flex-col gap-3 rounded-[1.125rem] bg-white p-4 shadow-[0_0.5rem_1rem_-0.875rem_rgba(2,51,65,0.5)] transition duration-500 hover:-translate-y-0.5 hover:shadow-[0_1rem_1.5rem_-1rem_rgba(2,51,65,0.55)]">
                        <span aria-hidden="true" className={cn("grid size-10 place-items-center rounded-xl transition-colors duration-500", i ? "bg-[#fff6b0] text-brand group-hover:bg-sun" : "bg-mint text-leaf group-hover:bg-leaf group-hover:text-white")}><Icon size="1.25rem" /></span>
                        <span className="text-[0.9375rem] font-medium leading-snug text-brand">{t}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <p className="mt-4 flex items-center gap-2 text-[0.8125rem] text-muted-foreground"><span aria-hidden="true" className="size-1.5 rounded-full bg-leaf" />Your step-by-step path opens in your dashboard once your account is created.</p>
              <div className="mt-auto flex flex-wrap items-center gap-5 pt-8">
                <Link href={accountUrl(a.id, "signup")} className={rollPill("dark")}><RollLabel>{`Create ${a.title.toLowerCase()} account`}</RollLabel></Link>
                <Link href={accountUrl(a.id, "login")} className="inline-flex min-h-11 items-center text-[0.84375rem] font-semibold text-leaf underline underline-offset-4">Sign in</Link>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section id="process" className="bg-[linear-gradient(180deg,#fff,#eaf8f2_55%,#fff)] py-20">
        <div className={wrap}>
          <SectionHead center label="How it works" title={<>From registration to <Accent>investment discussions</Accent></>} />
          <StepLine items={JOURNEY} />
        </div>
      </section>
      <section className="wash py-20">
        <div className={wrap}><FaqSection title="Before you join" /></div>
      </section>
    </>
  );
}
