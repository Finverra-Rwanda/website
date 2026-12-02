"use client";

import { ArrowLeft, Check, MailCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { PLATFORM_URL } from "@/lib/content";
import { previewSession, ROLES, type Role } from "@/lib/portal";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { BlindsBand } from "../blinds-panel";
import { Accent } from "../ui-bits";
import { Field, PasswordField, Status, Submit } from "./ui";

// Every form uses method="dialog": outside a dialog the browser then sends nothing, even before React has loaded.
// portal-safety.test.ts keeps it that way.

const link = "font-semibold text-leaf underline underline-offset-4 hover:text-brand";

/** Left: the dark green blinds panel with where you are on the way in. Right: the form on plain white. */
function AuthFrame({ eyebrow, headline, text, note, steps, current, children }: { eyebrow: string; headline: readonly [string, string] | readonly string[]; text: string; note?: string; steps?: readonly string[]; current?: number; children: ReactNode }) {
  return (
    <div className="grid flex-1 lg:grid-cols-[0.82fr_1fr]">
      <BlindsBand className="flex flex-col px-6 py-7 sm:px-10 lg:px-14 lg:py-9">
        <Link href="/" className="w-fit rounded-full"><Image src="/logo-finverra.png" alt="Finverra, Finance with Trust" width={124} height={52} className="h-[3.25rem] w-[7.75rem]" /></Link>
        <div className="my-auto py-8">
          <p className="flex items-center gap-3 text-[0.9375rem] font-semibold text-[#9af0d0]"><span aria-hidden="true" className="h-1 w-8 rounded-full bg-sun" />{eyebrow}</p>
          <p className="mt-4 text-[2.125rem] font-medium leading-[1.12] tracking-[-0.03em] text-white lg:text-[2.75rem]">{headline[0]}<br /><em className="font-serif text-[1.14em] font-normal italic text-[#9af0d0]">{headline[1]}</em></p>
          <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-white/90">{text}</p>
          {steps && <ol className="relative mt-9 hidden lg:block">
            <li aria-hidden="true" className="absolute bottom-4 left-[1.0625rem] top-4 w-0.5 bg-white/25" />
            {steps.map((step, i) => {
              const done = current !== undefined && i < current;
              const here = i === current;
              return (
                <li key={step} aria-current={here ? "step" : undefined} className="relative flex items-center gap-4 py-2.5">
                  <span aria-hidden="true" className={cn("relative grid size-9 place-items-center rounded-full text-[0.875rem] font-bold", done ? "bg-[#22c08a] text-white" : "bg-white text-brand", here && "ring-[0.25rem] ring-sun")}>
                    {done ? <Check aria-hidden="true" className="size-4" /> : i + 1}
                  </span>
                  <span className={cn("text-[0.9375rem]", here ? "font-semibold text-white" : "text-white/85")}>{step}{done && <span className="sr-only"> (done)</span>}</span>
                </li>
              );
            })}
          </ol>}
          {note && <p className="mt-7 hidden max-w-sm text-[0.9375rem] leading-relaxed text-white/80 lg:block">{note}</p>}
        </div>
        <Link href="/portal" className="hidden w-fit items-center gap-2 text-[0.9375rem] font-semibold text-white hover:text-sun lg:inline-flex"><ArrowLeft aria-hidden="true" className="size-4" />Change role</Link>
      </BlindsBand>
      <div className="grid place-items-center px-6 py-12">
        <div className="rise w-full max-w-[25rem]">{children}</div>
      </div>
    </div>
  );
}

const Heading = ({ children, sub }: { children: ReactNode; sub: ReactNode }) => (
  <div className="mb-8">
    <h1 className="text-[1.875rem] font-medium tracking-[-0.025em] text-brand">{children}</h1>
    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{sub}</p>
  </div>
);

export function LoginForm({ role }: { role: Role }) {
  const r = ROLES[role];
  const router = useRouter();
  const submit = (e: FormEvent) => { e.preventDefault(); router.push(r.home); };
  return (
    <AuthFrame eyebrow={`${r.name} portal`} headline={r.headline} text={r.intro} note={r.prepare} steps={r.steps}>
      {previewSession.verified && (
        <p role="status" className="mb-6 flex items-center gap-2.5 border-l-4 border-leaf pl-3 text-[0.84375rem] font-medium text-brand">Preview: verification done. You can sign in.</p>
      )}
      <Heading sub={r.welcome}>Welcome <Accent>back</Accent></Heading>
      <form method="dialog" onSubmit={submit} className="space-y-6">
        <Field label="Email address" type="email" required maxLength={160} autoComplete="off" placeholder="you@example.com" />
        <PasswordField label="Password" required maxLength={128} />
        <div className="flex flex-wrap justify-between gap-3 text-[0.8125rem]">
          <a href={`${PLATFORM_URL}/dashboard/${role}/login`} className={link}>Forgot password?</a>
          <Link href={`/portal/${role}/verify`} className={link}>Verify account</Link>
        </div>
        <Submit className="w-full">Sign in</Submit>
      </form>
      <p className="mt-8 border-t border-brand/10 pt-5 text-center text-[0.875rem] text-muted-foreground">New to FINVERRA? <Link href={`/portal/${role}/signup`} className={link}>Create an account</Link></p>
    </AuthFrame>
  );
}

export function StaffLoginForm() {
  const router = useRouter();
  const submit = (e: FormEvent) => { e.preventDefault(); router.push("/portal/staff"); };
  return (
    <AuthFrame eyebrow="Staff" headline={["Finance, admin", "and reception."]} text="Sign in with your staff account. Staff accounts are not created here.">
      <Heading sub="Manage verification, projects, publication, payments and reports.">Staff <Accent>sign in</Accent></Heading>
      <form method="dialog" onSubmit={submit} className="space-y-6">
        <Field label="Email address" type="email" required maxLength={160} autoComplete="off" />
        <PasswordField label="Password" required maxLength={128} />
        <p className="text-[0.8125rem]"><a href={`${PLATFORM_URL}/dashboard`} className={link}>Real staff sign in on the current platform</a></p>
        <Submit className="w-full">Sign in</Submit>
      </form>
    </AuthFrame>
  );
}

export function SignupForm({ role }: { role: Role }) {
  const r = ROLES[role];
  const router = useRouter();
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    previewSession.email = e.currentTarget.querySelector<HTMLInputElement>('input[type="email"]')?.value ?? "";
    previewSession.verified = false;
    router.push(`/portal/${role}/verify`);
  }
  return (
    <AuthFrame eyebrow={`${r.name} portal`} headline={r.headline} text={r.intro} note={r.prepare} steps={r.steps} current={0}>
      <Heading sub={r.joinLine}>Join <Accent>FINVERRA</Accent></Heading>
      <form method="dialog" onSubmit={submit} className="space-y-5">
        <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
          <Field label="First name" required maxLength={60} autoComplete="given-name" />
          <Field label="Last name" required maxLength={60} autoComplete="family-name" />
        </div>
        <Field label="Phone number" type="tel" required maxLength={20} pattern="\+?[0-9 ]{9,18}" title="Digits only, with the country code, for example +250 7XX XXX XXX" autoComplete="tel" placeholder="+250 7XX XXX XXX" />
        <Field label="Email address" type="email" required maxLength={160} autoComplete="email" placeholder="you@example.com" />
        <PasswordField label="Password" required minLength={8} maxLength={128} hint="At least 8 characters" />
        <Submit className="w-full">Create account</Submit>
      </form>
      <p className="mt-7 border-t border-brand/10 pt-5 text-center text-[0.875rem] text-muted-foreground">
        Already have a code? <Link href={`/portal/${role}/verify`} className={link}>Verify account</Link><br />
        Already registered? <Link href={`/portal/${role}/login`} className={link}>Sign in</Link>
      </p>
    </AuthFrame>
  );
}

const DIGITS = 5;

export function VerifyForm({ role }: { role: Role }) {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [note, setNote] = useState("");
  const submit = (e: FormEvent) => { e.preventDefault(); previewSession.verified = true; router.push(`/portal/${role}/login`); };
  return (
    <AuthFrame eyebrow="Account verification" headline={["One step away", "from your dashboard."]} text="Enter the code from your email to activate your account." steps={["Create an account", "Verify your email", "Sign in"]} current={1}>
      <MailCheck aria-hidden="true" strokeWidth={1.5} className="mb-4 size-10 text-leaf" />
      <Heading sub={<>On the live platform, a {DIGITS}-digit code is emailed to {previewSession.email ? <strong className="font-semibold text-brand">{previewSession.email}</strong> : "your address"}. In this preview, any {DIGITS} digits work.</>}>
        Check your <Accent>email</Accent>
      </Heading>
      <form method="dialog" onSubmit={submit} className="space-y-6">
        <div>
          <label htmlFor="code" className="text-[0.8125rem] font-semibold text-brand">Verification code</label>
          {/* one real input (paste and autofill work) drawn as five underlines */}
          <div className="relative mt-2">
            <input id="code" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, DIGITS))} required pattern={`\\d{${DIGITS}}`} title={`Enter the ${DIGITS} digits`} inputMode="numeric" autoComplete="one-time-code" aria-describedby="code-hint" className="peer absolute inset-0 z-10 w-full cursor-text bg-transparent text-transparent caret-transparent outline-none selection:bg-transparent" />
            <div aria-hidden="true" className="grid grid-cols-5 gap-3 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-8 peer-focus-visible:outline-accent">
              {Array.from({ length: DIGITS }, (_, i) => (
                <span key={i} className={cn("grid h-14 place-items-center border-b-[3px] text-[1.75rem] font-semibold text-brand transition-colors", code[i] ? "border-leaf" : i === code.length ? "border-sun" : "border-brand/15")}>{code[i]}</span>
              ))}
            </div>
          </div>
          <p id="code-hint" className="mt-3 text-[0.78125rem] text-muted-foreground">A code expires after 10 minutes and works once. Never share it, not even with FINVERRA staff.</p>
        </div>
        <Submit className="w-full">Verify account</Submit>
      </form>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-brand/10 pt-5 text-[0.8125rem]">
        <button type="button" onClick={() => setNote("Preview: no email is sent.")} className={cn(link, "min-h-11")}>Resend code</button>
        <Link href={`/portal/${role}/login`} className={link}>Back to sign in</Link>
        <div className="w-full"><Status>{note}</Status></div>
      </div>
    </AuthFrame>
  );
}
