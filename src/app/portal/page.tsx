/* eslint-disable @next/next/no-img-element */
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/site-header";
import { Accent, RollLink } from "@/components/ui-bits";
import { ROLES, type Role } from "@/lib/portal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Choose your account" };

export default function ChooseRole() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex items-center justify-between gap-4 px-6 pt-5 sm:px-10">
        <Link href="/" className="rounded-full"><Logo /></Link>
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-[0.84375rem] font-semibold text-brand hover:text-leaf"><ArrowLeft aria-hidden="true" className="size-4" />Back to home</Link>
      </div>
      <h1 className="rise mt-4 px-6 text-center text-[1.875rem] font-medium tracking-[-0.025em] text-brand sm:text-[2.25rem]">How will you use <Accent>FINVERRA?</Accent></h1>

      {/* two halves, not two cards: the one you point at takes more room */}
      <div className="relative mt-6 flex flex-1 flex-col lg:flex-row">
        {(Object.keys(ROLES) as Role[]).map((role, i) => {
          const r = ROLES[role];
          return (
            <section key={role} aria-labelledby={`${role}-title`} className={cn("group/half flex flex-col items-center justify-center px-6 py-9 text-center transition-[flex-grow] duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] lg:basis-0 lg:grow lg:hover:grow-[1.35] lg:focus-within:grow-[1.35]", i === 0 ? "flutes" : "wash")}>
              <div className="w-40 overflow-hidden rounded-b-[1.5rem] rounded-t-full ring-8 ring-white/70 sm:w-48">
                <img src={r.image} alt="" className="aspect-[4/5] w-full object-cover transition-transform duration-1000 group-hover/half:scale-110" />
              </div>
              <h2 id={`${role}-title`} className="mt-6 text-[1.625rem] font-semibold tracking-tight text-brand">{r.name}</h2>
              <p className="mt-2 max-w-sm text-[0.9375rem] leading-relaxed text-[#2c454e]">{r.choose}</p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <RollLink href={`/portal/${role}/login`}>{`Continue as ${r.name.toLowerCase()}`}</RollLink>
                <Link href={`/portal/${role}/signup`} className="inline-flex min-h-11 items-center text-[0.84375rem] font-semibold text-leaf underline underline-offset-4">Create an account</Link>
              </div>
            </section>
          );
        })}
        <span aria-hidden="true" className="absolute left-1/2 top-1/2 hidden size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white font-serif text-[1.25rem] italic text-leaf shadow-[0_0_0_0.3125rem_#ffec00] lg:grid">or</span>
      </div>

      <p className="flex flex-wrap items-center justify-center gap-x-2 px-6 py-4 text-center text-[0.84375rem] text-muted-foreground">
        Finance, admin or reception?
        <Link href="/portal/staff/login" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand underline underline-offset-4">Staff sign in<ArrowRight aria-hidden="true" className="size-4" /></Link>
      </p>
    </div>
  );
}
