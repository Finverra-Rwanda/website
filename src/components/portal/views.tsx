// Dashboard screens with nothing to type into: open layouts, lines and circles rather than cards.
import { Award, Bell, Check, Circle } from "lucide-react";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ACCOUNTS } from "@/lib/content";
import { DASHBOARDS, PROFILE_ITEMS } from "@/lib/portal";
import { cn } from "@/lib/utils";
import { Accent, Eyebrow, h2, RollLink, textLink, wrap } from "../ui-bits";
import { Greeting } from "./greeting";

export function PageTitle({ eyebrow, title, children, action }: { eyebrow: string; title: ReactNode; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className={cn(wrap, "rise flex flex-wrap items-end justify-between gap-5 pb-9 pt-10")}>
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className={cn(h2, "mt-4 text-brand")}>{title}</h1>
        {children && <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">{children}</p>}
      </div>
      {action}
    </div>
  );
}

export type Step = { title: string; note: string };

/** Steps along one line, filled up to where you are. Leave `here` out to show the process only. */
export function JourneyLine({ steps, here, label }: { steps: Step[]; here?: number; label: string }) {
  const filled = `${((here ?? 0) / (steps.length - 1)) * 100}%`;
  const edge = `${50 / steps.length}%`;
  return (
    <ol aria-label={label} style={{ "--cols": `repeat(${steps.length}, minmax(0, 1fr))`, "--edge": edge } as CSSProperties} className="relative grid lg:grid-cols-[var(--cols)] lg:gap-4">
      <li aria-hidden="true" style={{ "--filled": filled } as CSSProperties} className="absolute bottom-6 left-[1.125rem] top-6 w-1 rounded-full bg-brand/10 lg:bottom-auto lg:left-[var(--edge)] lg:right-[var(--edge)] lg:top-[1.125rem] lg:h-1 lg:w-auto">
        <span className="block h-[var(--filled)] w-full rounded-full bg-leaf lg:h-full lg:w-[var(--filled)]" />
      </li>
      {steps.map((s, i) => {
        const done = here !== undefined && i < here;
        return (
          <li key={s.title} aria-current={i === here ? "step" : undefined} className="relative flex items-start gap-4 py-3 lg:flex-col lg:items-center lg:gap-3 lg:py-0 lg:text-center">
            <span aria-hidden="true" className={cn("grid size-10 shrink-0 place-items-center rounded-full text-[0.9375rem] font-bold", done ? "bg-leaf text-white" : "bg-white text-brand ring-2 ring-brand/15", i === here && "ring-[0.3125rem] ring-sun")}>{done ? <Check className="size-5" strokeWidth={3} /> : i + 1}</span>
            <span className="lg:px-1">
              <span className={cn("block text-[0.90625rem] leading-snug text-brand", i === here ? "font-bold" : "font-semibold")}>{s.title}</span>
              {done && <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-leaf px-2.5 py-0.5 text-[0.8125rem] font-semibold text-white">Achieved</span>}
              <span className="mt-1 block text-[0.875rem] leading-snug text-muted-foreground">{s.note}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * The steps shown on Join Now before sign-up, now inside the dashboard. Signing in means the
 * account exists, so the first step is always shown as achieved.
 */
export const joinPath = (role: "entrepreneur" | "investor"): Step[] =>
  ACCOUNTS.find((a) => a.id === role)!.steps.map((s) => ({ title: s.title, note: s.text }));

/** The green band at the top of every dashboard home: greeting, headline, actions and the path. */
export function HomeBand({ greeting, title, actions, children }: { greeting: ReactNode; title: ReactNode; actions: ReactNode; children: ReactNode }) {
  return (
    <section className="flutes -mt-[4.75rem] pb-12 pt-32">
      <div className={wrap}>
        <div className="rise flex flex-wrap items-end justify-between gap-6">
          <div>
            {greeting}
            <h1 className="mt-2 text-[2rem] font-medium leading-[1.14] tracking-[-0.03em] text-brand sm:text-[2.625rem]">{title}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-4">{actions}</div>
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

export function DashboardHome() {
  return (
    <>
      <HomeBand
        greeting={<Greeting name={DASHBOARDS.entrepreneur.user.first} />}
        title={<>Build with FINVERRA, <Accent>step by step.</Accent></>}
        actions={<><RollLink href="/portal/dashboard/profile">Complete profile</RollLink><Link href="/portal/dashboard/appointments" className={textLink}>Book an appointment</Link></>}
      >
        <JourneyLine label="Your path" steps={joinPath("entrepreneur")} here={1} />
      </HomeBand>

      <section className={cn(wrap, "grid gap-12 py-14 lg:grid-cols-[1.35fr_1fr] lg:gap-20")}>
        <div>
          <Eyebrow>Account verification</Eyebrow>
          <h2 className={cn(h2, "mt-4 text-brand")}>Complete your profile to get <Accent>verified</Accent></h2>
          <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-muted-foreground">FINVERRA reviews your entrepreneur profile before you continue with applications, payments and project registration.</p>
          <ul className="mt-7 border-t border-brand/12">
            {PROFILE_ITEMS.map((p) => (
              <li key={p.title} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-brand/12 py-3.5">
                <Circle aria-hidden="true" className="size-[1.125rem] shrink-0 text-leaf/50" />
                <span className="text-[0.9375rem] font-semibold text-brand">{p.title}</span>
                <span className="ml-auto text-[0.8125rem] text-muted-foreground">{p.hint}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="self-center">
          <p className="font-serif text-[1.75rem] italic leading-snug text-brand">A complete profile helps FINVERRA confirm who you are, how to reach you and where you are.</p>
          <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted-foreground">Once verified, your account is trusted for applications and investment activity on the platform.</p>
          <p className="mt-6 border-l-4 border-sun pl-4 text-[0.875rem] leading-relaxed text-brand"><strong>Tip.</strong> Use a clear passport-style photo, and type your details exactly as they appear on your ID.</p>
          <RollLink href="/portal/dashboard/profile" look="light" className="mt-7">Go to my profile</RollLink>
        </aside>
      </section>
    </>
  );
}

const STAGES = [
  { title: "Project submitted", text: "You send your project registration form to FINVERRA." },
  { title: "FINVERRA review", text: "Allow 24 hours." },
  { title: "Decision", text: "Approved, declined, or more information needed." },
  { title: "Registration document", text: "Your details, your project information and a unique Project Identification Number." },
  { title: "Publication approval", text: "Once authorised, send photos and a description for approval." },
  { title: "Published", text: "Your project appears on the platform." },
];

export function ApplicationStatus() {
  return (
    <>
      <PageTitle eyebrow="Entrepreneur application" title={<>Application <Accent>status</Accent></>} action={<RollLink href="/portal/dashboard/apply">Register a project</RollLink>} />
      <div className={cn(wrap, "grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20")}>
        <div>
          <p className="text-[0.8125rem] font-semibold text-muted-foreground">Current status</p>
          <p className="mt-1 font-serif text-[2.75rem] italic leading-none text-brand">Not submitted</p>
          <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-muted-foreground">You have not registered a project yet. When you do, you can follow it here.</p>
          <p className="mt-7 max-w-sm border-l-4 border-sun pl-4 text-[0.875rem] leading-relaxed text-brand">You can register more than one project from one account. Each gets its own number and its own approval.</p>
        </div>
        <ol aria-label="Application stages" className="relative">
          <li aria-hidden="true" className="absolute bottom-5 left-[0.9375rem] top-3 w-0.5 border-l-2 border-dashed border-brand/20" />
          {STAGES.map((s, i) => (
            <li key={s.title} className="relative flex gap-5 pb-7 last:pb-0">
              <span aria-hidden="true" className="z-10 grid size-8 shrink-0 place-items-center rounded-full bg-white text-[0.78125rem] font-bold text-brand/55 ring-2 ring-brand/15">{i + 1}</span>
              <div className="pt-1">
                <h2 className="text-[1rem] font-semibold text-brand">{s.title}</h2>
                <p className="mt-0.5 text-[0.875rem] leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

/** An icon inside quiet rings, for screens that have nothing to show yet. */
export function Rings({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden="true" className="relative mx-auto grid size-48 place-items-center">
      <span className="spin-slow absolute inset-0 rounded-full border border-dashed border-leaf/35" />
      <span className="absolute inset-6 rounded-full bg-mint/70" />
      <span className="relative grid size-20 place-items-center rounded-full bg-white text-leaf shadow-[0_0_0_0.3125rem_#ffec00]">{children}</span>
    </span>
  );
}

const ALERTS = ["Application received", "Application approved", "Application declined", "Additional information required", "Project publication approved", "Project successfully published"];

export const Notifications = () => <NotificationList eyebrow="Entrepreneur workspace" items={ALERTS} />;

export function NotificationList({ eyebrow, items }: { eyebrow: string; items: string[] }) {
  return (
    <>
      <PageTitle eyebrow={eyebrow} title={<>Your <Accent>notifications</Accent></>}>Alerts and updates from FINVERRA about your account.</PageTitle>
      <div className={cn(wrap, "grid items-center gap-12 lg:grid-cols-2 lg:gap-20")}>
        <div className="text-center">
          <Rings><Bell className="size-8" /></Rings>
          <h2 className="mt-5 text-[1.25rem] font-semibold tracking-tight text-brand">No notifications yet</h2>
          <p className="mt-1 text-[0.875rem] text-muted-foreground">New updates will appear here.</p>
        </div>
        <div>
          <h2 className="text-[0.875rem] font-bold text-brand">You will be told about</h2>
          <ul className="mt-3 border-t border-brand/12">
            {items.map((a) => <li key={a} className="flex items-center gap-3.5 border-b border-brand/12 py-3.5 text-[0.9375rem] text-brand"><span aria-hidden="true" className="size-2 rounded-full bg-sun ring-4 ring-sun/25" />{a}</li>)}
          </ul>
        </div>
      </div>
    </>
  );
}

const CONTENTS = [
  { title: "Your personal information", text: "As verified on your profile." },
  { title: "Your project information", text: "As submitted on the registration form." },
  { title: "Project Identification Number", text: "A unique number for each project." },
];

export function Certificate() {
  return (
    <>
      <PageTitle eyebrow="Certificate" title={<>Project Registration <Accent>document</Accent></>}>It becomes available within 24 hours of submitting a project, once FINVERRA has reviewed it.</PageTitle>
      <div className={cn(wrap, "grid items-center gap-12 lg:grid-cols-2 lg:gap-20")}>
        <div className="text-center">
          <Rings><Award className="size-8" /></Rings>
          <h2 className="mt-5 text-[1.25rem] font-semibold tracking-tight text-brand">Nothing issued yet</h2>
          <RollLink href="/portal/dashboard/apply" className="mt-5">Register a project</RollLink>
        </div>
        <div>
          <h2 className="text-[0.875rem] font-bold text-brand">What the document contains</h2>
          <ol className="mt-3 border-t border-brand/12">
            {CONTENTS.map((c, i) => (
              <li key={c.title} className="flex gap-5 border-b border-brand/12 py-5">
                <span aria-hidden="true" className="font-serif text-[2rem] italic leading-none text-leaf">{i + 1}</span>
                <span><span className="block text-[1rem] font-semibold text-brand">{c.title}</span><span className="block text-[0.875rem] text-muted-foreground">{c.text}</span></span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
