/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { FaqSection } from "@/components/sections";
import { Accent, PageHero, rollPill, RollLabel, RollLink, SectionHead, wrap } from "@/components/ui-bits";
import { WavePath } from "@/components/wave-path";
import { ACCOUNTS, JOURNEY, PHOTOS, accountUrl } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Join Now" };

export default function Join() {
  return (
    <>
      <PageHero label="Join now" title={<>One platform, <Accent>two clear paths.</Accent></>} image={PHOTOS.sunrise} actions={<><RollLink href="/join#entrepreneur">I need funding</RollLink><RollLink href="/join#investor" look="light">I want to invest</RollLink></>}>
        Choose the account that fits your role. Each has its own registration, dashboard and permissions.
      </PageHero>

      <div className={cn(wrap, "grid gap-20 py-20 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-brand/15")}>
        {ACCOUNTS.map((a, i) => (
          <section key={a.id} id={a.id} aria-labelledby={`${a.id}-title`} className={cn("flex flex-col scroll-mt-28", i ? "lg:pl-14" : "lg:pr-14")}>
            <div className="flex items-center gap-6">
              <img src={a.image} alt="" loading="lazy" className="blob size-28 shrink-0 object-cover sm:size-36" />
              <div>
                <em className="font-serif text-[1.4375rem] italic text-leaf">{a.tag}</em>
                <h2 id={`${a.id}-title`} className="text-[1.625rem] font-semibold leading-tight tracking-tight text-brand">{a.title} account</h2>
              </div>
            </div>
            <p className="mt-5 text-[0.9375rem] text-muted-foreground">{a.summary}</p>
            <ol className="relative mt-8">
              <li aria-hidden="true" className="absolute bottom-6 left-[0.9375rem] top-2 w-0.5 bg-[linear-gradient(180deg,#023341,#22c08a)]" />
              {a.steps.map((s, n) => (
                <li key={s.title} className="reveal relative flex gap-5 pb-6">
                  <span aria-hidden="true" className="z-10 grid size-8 shrink-0 place-items-center rounded-full bg-white text-[0.78125rem] font-bold text-leaf ring-2 ring-leaf/40">{n + 1}</span>
                  <span>
                    <h3 className="text-[0.96875rem] font-semibold text-brand">{s.title}</h3>
                    <p className="mt-1 text-[0.84375rem] leading-relaxed text-muted-foreground">{s.text}</p>
                  </span>
                </li>
              ))}
            </ol>
            <h3 className="mt-3 text-[0.875rem] font-bold text-brand">In your dashboard</h3>
            <ul className="mt-3 space-y-2.5">
              {a.tools.map((t) => <li key={t} className="flex gap-2.5 text-[0.875rem]"><Check aria-hidden="true" size="1.0625rem" className="mt-0.5 shrink-0 text-leaf" />{t}</li>)}
            </ul>
            <div className="mt-auto flex flex-wrap items-center gap-5 pt-9">
              <Link href={accountUrl(a.id, "signup")} className={rollPill("dark")}><RollLabel>{`Create ${a.title.toLowerCase()} account`}</RollLabel></Link>
              <Link href={accountUrl(a.id, "login")} className="inline-flex min-h-11 items-center text-[0.84375rem] font-semibold text-leaf underline underline-offset-4">Sign in</Link>
            </div>
          </section>
        ))}
      </div>

      <section id="process" className="bg-[linear-gradient(180deg,#fff,#eaf8f2_55%,#fff)] py-20">
        <div className={wrap}>
          <SectionHead center label="How it works" title={<>From registration to <Accent>investment discussions</Accent></>} />
          <WavePath items={JOURNEY} />
        </div>
      </section>
      <section className="wash py-20">
        <div className={wrap}><FaqSection title="Before you join" /></div>
      </section>
    </>
  );
}
