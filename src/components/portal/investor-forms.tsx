"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { Project } from "@/lib/content";
import { matchProjects, type Interests } from "@/lib/match";
import { previewSession } from "@/lib/portal";
import { cn } from "@/lib/utils";
import { ProjectRows } from "../project-rows";
import { Accent, field, RollLabel, rollPill, textLink, wrap } from "../ui-bits";
import { Part, ProgressRing, Radios } from "./forms";
import { Field, Status, Submit } from "./ui";
import { PageTitle } from "./views";

// Every form uses method="dialog": outside a dialog the browser then sends nothing, even before React has loaded.
// portal-safety.test.ts keeps it that way.

const PERSON = ["Date of birth", "Nationality", "Country of residence", "Home address"];
const COMPANY = ["Company name", "Registration number", "Country of registration", "Company address", "Your role in the company"];

function LongText({ id, label, hint, value, onChange }: { id: string; label: string; hint: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="sm:col-span-2">
      <label htmlFor={id} className="text-[0.8125rem] font-semibold text-brand">{label}</label>
      <textarea id={id} required rows={3} maxLength={1500} value={value} onChange={(e) => onChange(e.target.value)} aria-describedby={`${id}-hint`} className={cn(field, "h-auto resize-y py-2")} />
      <p id={`${id}-hint`} className="mt-1 text-[0.75rem] text-muted-foreground">{hint}</p>
    </div>
  );
}

export function InvestorVerification() {
  const [kind, setKind] = useState("");
  const [values, setValues] = useState<Record<string, string>>({});
  const [note, setNote] = useState("");
  const set = (key: string) => (value: string) => { setValues((old) => ({ ...old, [key]: value })); setNote(""); };
  const bind = (key: string) => ({ value: values[key] ?? "", onChange: (e: { target: { value: string } }) => set(key)(e.target.value) });
  const filled = (keys: string[]) => keys.every((k) => values[k]?.trim());
  const names = kind === "Company" ? COMPANY : PERSON;
  const done = [!!kind && filled(names), filled(["ID type", "ID number"]), filled(["funds"])];
  const submit = (e: FormEvent) => { e.preventDefault(); setNote("Preview: nothing was sent. On the live platform, FINVERRA verifies your identity and source of funds."); };

  return (
    <>
      <PageTitle eyebrow="Account verification" title={<>Investor <Accent>verification</Accent></>}>FINVERRA asks for a limited number of documents to confirm who you are and where your investment funds come from.</PageTitle>
      <div className={cn(wrap, "grid items-start gap-12 lg:grid-cols-[1fr_16rem]")}>
        <form method="dialog" onSubmit={submit} className="order-2 lg:order-1">
          <Part title="Who is investing" help="Register as a person or as a company.">
            <div className="sm:col-span-2"><Radios legend="Investor type" name="kind" options={["Individual", "Company"]} value={kind} onChange={(v) => { setKind(v); setNote(""); }} /></div>
            {kind && names.map((name) => <Field key={name} label={name} required maxLength={160} type={name === "Date of birth" ? "date" : "text"} {...bind(name)} />)}
          </Part>
          <Part title="Identification" help={kind === "Company" ? "Of the person registering the company, with the company’s certificate." : "Used to confirm who you are."}>
            <div className="sm:col-span-2"><Radios legend="ID type" name="id-type" options={["National ID", "Passport"]} value={values["ID type"] ?? ""} onChange={set("ID type")} /></div>
            <Field label="ID number" required maxLength={32} autoComplete="off" {...bind("ID number")} />
            <Field label="Copy of your ID" type="file" accept=".pdf,image/*" hint="PDF or photo" />
            {kind === "Company" && <Field label="Certificate of registration" type="file" accept=".pdf,image/*" hint="PDF or photo" />}
          </Part>
          <Part title="Source of funds" help="Where the money you plan to invest comes from.">
            <LongText id="funds" label="Where do your investment funds come from?" hint="A short, plain description." value={values.funds ?? ""} onChange={set("funds")} />
            <Field label="Supporting documents" type="file" multiple accept=".pdf,image/*" hint="PDF or photos" className="sm:col-span-2" />
          </Part>
          <div className="flex flex-wrap items-center gap-4 border-t border-brand/12 pt-8">
            <Submit>Submit for verification</Submit>
            <div className="max-w-sm"><Status>{note}</Status></div>
          </div>
        </form>
        <ProgressRing items={["Who is investing", "Identification", "Source of funds"]} done={done} />
      </div>
    </>
  );
}

/** Choices as large words; a yellow line marks what is picked. */
function Picks({ legend, options, value, onChange }: { legend: string; options: string[]; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <fieldset className="sm:col-span-2">
      <legend className="text-[0.8125rem] font-semibold text-brand">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-x-9 gap-y-3">
        {options.map((option) => (
          <label key={option} className="group relative flex min-h-11 cursor-pointer items-center font-serif text-[2rem] italic leading-none text-brand/45 transition-colors hover:text-brand has-checked:text-brand has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-accent">
            <input type="checkbox" checked={value.includes(option)} onChange={(e) => onChange(e.target.checked ? [...value, option] : value.filter((v) => v !== option))} className="sr-only" />
            {option}
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 rounded-full bg-sun transition-transform duration-300 group-has-checked:scale-x-100" />
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const unique = (values: string[]) => [...new Set(values.filter(Boolean))];

export function InterestsForm({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const [chosen, setChosen] = useState<Interests>(() => previewSession.interests);
  const choose = (next: Interests) => { previewSession.interests = next; setChosen(next); };
  const picked = chosen.sectors.length + chosen.stages.length > 0;
  const matches = matchProjects(projects, chosen);
  const submit = (e: FormEvent) => { e.preventDefault(); router.push("/portal/investor/projects"); };
  return (
    <>
      <PageTitle eyebrow="Investment interests" title={<>What do you want <Accent>to invest in?</Accent></>}>Your matches update as you choose. In this preview, choices last until you reload the page.</PageTitle>
      <div className={cn(wrap, "grid items-start gap-12 lg:grid-cols-[1fr_18rem]")}>
        <form method="dialog" onSubmit={submit}>
          <Part title="Sectors" help="Choose any that interest you.">
            <Picks legend="Preferred investment sectors" options={unique(projects.map((p) => p.sector))} value={chosen.sectors} onChange={(sectors) => choose({ ...chosen, sectors })} />
          </Part>
          <Part title="Opportunities" help="The stage you prefer.">
            <Picks legend="Preferred business stage" options={unique(projects.map((p) => p.stage))} value={chosen.stages} onChange={(stages) => choose({ ...chosen, stages })} />
          </Part>
          <Part title="More about you" help="Optional. Helps the team understand what you look for.">
            <Field label="Areas of investment interest" maxLength={200} className="sm:col-span-2" />
            <Field label="Other preferences" maxLength={300} className="sm:col-span-2" />
          </Part>
          <div className="border-t border-brand/12 pt-8"><Submit>See my matches</Submit></div>
        </form>
        <aside className="border-t-4 border-sun pt-5 lg:sticky lg:top-28">
          <p aria-live="polite" className="text-brand">
            <span className="block font-serif text-[4rem] italic leading-none">{matches.length}</span>
            <span className="text-[0.875rem] font-semibold">{picked ? (matches.length === 1 ? "project matches" : "projects match") : "projects, before you choose"}</span>
          </p>
          <ul className="mt-4 border-t border-brand/12">
            {matches.map((p) => <li key={p.id} className="fade-in border-b border-brand/12 py-2.5 text-[0.875rem] font-semibold text-brand">{p.title}<span className="block text-[0.75rem] font-normal text-muted-foreground">{p.sector} · {p.stage}</span></li>)}
          </ul>
        </aside>
      </div>
    </>
  );
}

export function MatchedProjects({ projects }: { projects: Project[] }) {
  const { interests } = previewSession;
  const chosen = [...interests.sectors, ...interests.stages];
  const matches = matchProjects(projects, interests);
  return (
    <>
      <PageTitle eyebrow="Opportunities" title={<>Projects <Accent>matched to you</Accent></>} action={<Link href="/portal/investor/interests" className={textLink}>{chosen.length ? "Change my interests" : "Set my interests"}</Link>}>
        {chosen.length ? `Matched to: ${chosen.join(", ")}.` : "You have not chosen any interests yet, so every listed project is shown."}
      </PageTitle>
      <div className={wrap}>
        {matches.length ? (
          <ProjectRows projects={matches} href="/portal/investor/access" locked="Funding and details: unlock with access" />
        ) : (
          <p className="border-y border-brand/12 py-12 text-center font-serif text-[1.75rem] italic text-brand">No listed project matches those interests yet.</p>
        )}
      </div>
    </>
  );
}

const WHEN_PAID = ["You get a payment confirmation.", "Your access activates automatically.", "A receipt is issued and kept in your history.", "You are told whether the payment succeeded or failed."];

export function Payments() {
  const [note, setNote] = useState("");
  return (
    <>
      <PageTitle eyebrow="Investor workspace" title={<>Payments and <Accent>receipts</Accent></>} />
      <div className={cn(wrap, "grid gap-12 lg:grid-cols-2 lg:gap-20")}>
        <div>
          <p className="font-serif text-[2.75rem] italic leading-none text-brand">Full access</p>
          <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-muted-foreground">Detailed project information, paid online through XENTI-PAY. FINVERRA still has to confirm the plans and prices.</p>
          <button type="button" onClick={() => setNote("Preview: no payment is started. This screen asks for no card or mobile money details.")} className={cn(rollPill("dark"), "mt-7")}><RollLabel>Pay with XENTI-PAY</RollLabel></button>
          <div className="mt-3 max-w-sm"><Status>{note}</Status></div>
        </div>
        <ol className="border-t border-brand/12">
          {WHEN_PAID.map((step, i) => (
            <li key={step} className="flex items-center gap-5 border-b border-brand/12 py-4">
              <span aria-hidden="true" className="font-serif text-[1.75rem] italic leading-none text-leaf">{i + 1}</span>
              <span className="text-[0.9375rem] text-brand">{step}</span>
            </li>
          ))}
        </ol>
      </div>
      <section className={cn(wrap, "mt-16")} aria-labelledby="history">
        <h2 id="history" className="text-[1.25rem] font-semibold tracking-tight text-brand">Transaction history</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left text-[0.875rem]">
            <thead><tr className="border-b-2 border-brand/20 text-[0.75rem] text-muted-foreground">{["Date", "Reference", "Amount", "Status", "Receipt"].map((c) => <th key={c} scope="col" className="py-2.5 pr-4 font-semibold">{c}</th>)}</tr></thead>
            <tbody><tr className="border-b border-brand/12"><td colSpan={5} className="py-8 text-center text-muted-foreground">No transactions yet.</td></tr></tbody>
          </table>
        </div>
      </section>
    </>
  );
}
