"use client";

// The admin dashboard from section 3 of the requirements document. Every record here is made up and labelled "Sample".

import { Check, Search, Undo2 } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { JOURNEY } from "@/lib/content";
import { previewSession } from "@/lib/portal";
import { cn } from "@/lib/utils";
import { Accent, Eyebrow, field, h2, RollLink, RollLabel, rollPill, textLink, wrap } from "../ui-bits";
import { Greeting } from "./greeting";
import { Field, Status, Submit } from "./ui";
import { HomeBand, JourneyLine, PageTitle } from "./views";

// Every form uses method="dialog": outside a dialog the browser then sends nothing, even before React has loaded.
// portal-safety.test.ts keeps it that way.

type Kind = "Profile" | "Project" | "Publication";
const QUEUE: { id: string; kind: Kind; who: string; what: string }[] = [
  { id: "p1", kind: "Profile", who: "Sample entrepreneur A", what: "Identity and address to verify" },
  { id: "p2", kind: "Profile", who: "Sample investor B", what: "Identity and source of funds to verify" },
  { id: "r1", kind: "Project", who: "Sample entrepreneur C", what: "Sample project 1, registration submitted. Document due within 24 hours." },
  { id: "r2", kind: "Project", who: "Sample entrepreneur D", what: "Sample project 2, registration submitted. Document due within 24 hours." },
  { id: "u1", kind: "Publication", who: "Sample entrepreneur A", what: "Sample project 3, photos and description to approve" },
];
const WAITING: { kind: Kind; label: string }[] = [
  { kind: "Profile", label: "Profiles to verify" },
  { kind: "Project", label: "Projects to review" },
  { kind: "Publication", label: "Publications to approve" },
];

const SampleTag = () => <span className="rounded-full bg-sun px-2.5 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wider text-brand">Sample records</span>;

/** Decisions live in memory so the numbers and the list agree from page to page. */
function useDecisions() {
  const [decisions, setDecisions] = useState(() => previewSession.decisions);
  const decide = (id: string, decision?: string) => {
    const next = { ...previewSession.decisions };
    if (decision) next[id] = decision; else delete next[id];
    previewSession.decisions = next;
    setDecisions(next);
  };
  return { decisions, decide };
}

function ReviewList({ items, decisions, decide }: { items: typeof QUEUE } & ReturnType<typeof useDecisions>) {
  if (!items.length) return <p className="border-y border-brand/12 py-10 text-center font-serif text-[1.75rem] italic text-brand">Nothing waiting here.</p>;
  return (
    <ul className="border-t border-brand/12">
      {items.map((item) => (
        <li key={item.id} data-review className="grid items-center gap-x-6 gap-y-2 border-b border-brand/12 py-5 md:grid-cols-[9rem_1fr_auto]">
          <em className="font-serif text-[1.5rem] italic leading-none text-leaf">{item.kind}</em>
          <span>
            <span className="block text-[0.9375rem] font-semibold text-brand">{item.who}</span>
            <span className="block text-[0.8125rem] text-muted-foreground">{item.what}</span>
          </span>
          {decisions[item.id] ? (
            <span className="flex items-center gap-3">
              <span role="status" className="flex items-center gap-1.5 text-[0.84375rem] font-semibold text-brand"><Check aria-hidden="true" className="size-4 text-leaf" />{decisions[item.id]} (preview)</span>
              <button type="button" onClick={() => decide(item.id)} aria-label={`Undo decision for ${item.who}, ${item.kind}`} className="grid size-11 place-items-center rounded-full text-brand/60 hover:bg-mint hover:text-brand"><Undo2 aria-hidden="true" className="size-4" /></button>
            </span>
          ) : (
            <span className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <button type="button" onClick={() => decide(item.id, "Approved")} aria-label={`Approve ${item.who}, ${item.kind}`} className="min-h-11 rounded-full bg-brand px-5 text-[0.8125rem] font-semibold text-white hover:bg-[#0b6655]">Approve</button>
              <button type="button" onClick={() => decide(item.id, "Information requested")} aria-label={`Ask ${item.who} for information, ${item.kind}`} className="min-h-11 text-[0.8125rem] font-semibold text-leaf underline underline-offset-4">Ask for information</button>
              <button type="button" onClick={() => decide(item.id, "Declined")} aria-label={`Decline ${item.who}, ${item.kind}`} className="min-h-11 text-[0.8125rem] font-semibold text-red-700 underline underline-offset-4">Decline</button>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

const PROCESS = ["Accounts and checks", "Forms and documents", "Within 24 hours", "After approval", "Investors are told", "Trial, then paid", "Discussions"];

export function StaffHome() {
  const state = useDecisions();
  const waiting = QUEUE.filter((q) => !state.decisions[q.id]);
  return (
    <>
      <HomeBand
        greeting={<Greeting name="team" />}
        title={<>What needs you, <Accent>in one place.</Accent></>}
        actions={<><RollLink href="/portal/staff/reviews">Start reviewing</RollLink><Link href="/portal/staff/reports" className={textLink}>Reports</Link></>}
      >
        <dl className="grid gap-6 sm:grid-cols-3">
          {WAITING.map((w) => (
            <div key={w.kind} className="flex items-center gap-4 border-t-4 border-sun pt-4">
              <dd className="order-1 font-serif text-[4rem] italic leading-none text-brand">{waiting.filter((q) => q.kind === w.kind).length}</dd>
              <dt className="order-2 text-[0.9375rem] font-semibold text-brand">{w.label}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-4"><SampleTag /></p>
      </HomeBand>
      <section className={cn(wrap, "py-14")}>
        <Eyebrow>The facilitation process</Eyebrow>
        <div className="mt-8"><JourneyLine label="Facilitation process" steps={JOURNEY.map((s, i) => ({ title: s.title, note: PROCESS[i] }))} /></div>
      </section>
      <section className={wrap}>
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <h2 className={cn(h2, "text-brand")}>Needs your <Accent>decision</Accent></h2>
          <SampleTag />
        </div>
        <ReviewList items={waiting} {...state} />
      </section>
    </>
  );
}

/** Text tabs with a yellow line under the chosen one. */
function Tabs({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-x-8 gap-y-1">
      {options.map((o) => <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)} className="min-h-11 border-b-[3px] border-transparent text-[0.9375rem] font-semibold text-brand/50 transition-colors hover:text-brand aria-pressed:border-sun aria-pressed:text-brand">{o}</button>)}
    </div>
  );
}

const PUBLISH_CHECKS = ["Image sizes and formats", "Number of photographs", "Required project information", "Content quality"];

export function StaffReviews() {
  const state = useDecisions();
  const [tab, setTab] = useState("All");
  const items = QUEUE.filter((q) => tab === "All" || q.kind === tab);
  return (
    <>
      <PageTitle eyebrow="Verification, projects and publication" title={<>Review <Accent>and decide</Accent></>} action={<SampleTag />}>On the live platform the applicant is notified of each decision.</PageTitle>
      <div className={wrap}>
        <div className="mb-4"><Tabs label="Type of review" options={["All", "Profile", "Project", "Publication"]} value={tab} onChange={setTab} /></div>
        <ReviewList items={items} {...state} />
        <p className="mt-10 border-l-4 border-sun pl-4 text-[0.875rem] leading-relaxed text-brand"><strong>Before approving a publication, check:</strong> {PUBLISH_CHECKS.join(", ").toLowerCase()}.</p>
      </div>
    </>
  );
}

const USERS = [
  { name: "Sample entrepreneur A", type: "Entrepreneur", review: "p1", notes: "Sample project 3" },
  { name: "Sample entrepreneur C", type: "Entrepreneur", review: "", notes: "Sample project 1" },
  { name: "Sample entrepreneur D", type: "Entrepreneur", review: "", notes: "Sample project 2" },
  { name: "Sample investor B", type: "Investor", review: "p2", notes: "Interests: Education, Agri-Business" },
  { name: "Sample investor E", type: "Investor", review: "", notes: "Interests: Medical Health" },
];

export function StaffUsers() {
  const { decisions } = useDecisions();
  const [tab, setTab] = useState("Everyone");
  const [search, setSearch] = useState("");
  const shown = USERS.filter((u) => (tab === "Everyone" || `${u.type}s` === tab) && u.name.toLowerCase().includes(search.trim().toLowerCase()));
  const status = (review: string) => (!review ? "Verified" : decisions[review] ?? "Waiting for verification");
  return (
    <>
      <PageTitle eyebrow="User and investor management" title={<>Entrepreneurs <Accent>and investors</Accent></>} action={<SampleTag />} />
      <div className={wrap}>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-5">
          <Tabs label="Account type" options={["Everyone", "Entrepreneurs", "Investors"]} value={tab} onChange={setTab} />
          <label className="relative block w-full max-w-[18rem]">
            <span className="sr-only">Search by name</span>
            <Search aria-hidden="true" className="pointer-events-none absolute bottom-3.5 left-0 size-4 text-brand/50" />
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name" className={cn(field, "mt-0 pl-6")} />
          </label>
        </div>
        <p aria-live="polite" className="sr-only">{shown.length} accounts shown</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-[0.875rem]">
            <thead><tr className="border-b-2 border-brand/20 text-[0.75rem] text-muted-foreground">{["Name", "Account", "Verification", "Projects or interests"].map((c) => <th key={c} scope="col" className="py-2.5 pr-4 font-semibold">{c}</th>)}</tr></thead>
            <tbody>
              {shown.map((u) => (
                <tr key={u.name} className="border-b border-brand/12 transition-colors hover:bg-mint/50">
                  <th scope="row" className="py-4 pr-4 font-semibold text-brand">{u.name}</th>
                  <td className="py-4 pr-4 font-serif text-[1.25rem] italic text-leaf">{u.type}</td>
                  <td className="py-4 pr-4 text-brand">{status(u.review)}</td>
                  <td className="py-4 text-muted-foreground">{u.notes}</td>
                </tr>
              ))}
              {!shown.length && <tr className="border-b border-brand/12"><td colSpan={4} className="py-8 text-center text-muted-foreground">No account matches.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export function StaffPayments() {
  return (
    <>
      <PageTitle eyebrow="Payment management" title={<>XENTI-PAY <Accent>payments</Accent></>}>Confirmations, receipts, access activation and failed payments.</PageTitle>
      <div className={cn(wrap, "overflow-x-auto")}>
        <table className="w-full min-w-[40rem] text-left text-[0.875rem]">
          <thead><tr className="border-b-2 border-brand/20 text-[0.75rem] text-muted-foreground">{["Date", "Investor", "Reference", "Amount", "Status", "Access"].map((c) => <th key={c} scope="col" className="py-2.5 pr-4 font-semibold">{c}</th>)}</tr></thead>
          <tbody><tr className="border-b border-brand/12"><td colSpan={6} className="py-14 text-center text-muted-foreground">No payments to show. XENTI-PAY records will appear here once connected.</td></tr></tbody>
        </table>
      </div>
    </>
  );
}

const LEVELS = ["Public", "Free trial", "Full access", "Staff only"];
// first draft only: what the public website shows is public, everything else starts closed
const INFORMATION: [string, number][] = [
  ["Title and sector", 0], ["Short description", 0], ["Project photo", 0], ["Location and stage", 0],
  ["Funding needed", 2], ["Expected return", 2], ["Detailed project documents", 2], ["Owner contact details", 3],
];
const REQUIRED = ["Project name", "Sector", "Business stage", "Location", "Description"];
const ALERTS = ["Application received", "Application approved", "Application declined", "Additional information required", "Publication approved", "Project published", "New project, to investors", "Payment succeeded or failed"];

function RulePart({ title, help, children }: { title: string; help: string; children: ReactNode }) {
  return (
    <section className="border-t border-brand/12 py-9">
      <h2 className="text-[1.25rem] font-semibold tracking-tight text-brand">{title}</h2>
      <p className="mt-1 max-w-2xl text-[0.875rem] text-muted-foreground">{help}</p>
      <div className="mt-5">{children}</div>
    </section>
  );
}

const tick = "size-5 cursor-pointer accent-[#11805f]";

export function StaffRules() {
  const [level, setLevel] = useState(() => INFORMATION.map(([, from]) => from));
  const [note, setNote] = useState("");
  const submit = (e: FormEvent) => { e.preventDefault(); setNote("Preview: these settings are not saved and do not change what the website shows."); };
  return (
    <>
      <PageTitle eyebrow="Access, publication and notifications" title={<>The <Accent>rules</Accent></>}>A first draft for FINVERRA to decide.</PageTitle>
      <form method="dialog" onSubmit={submit} onChange={() => setNote("")} className={wrap}>
        <RulePart title="Access control" help="Choose who can first see each piece of project information. Wider access includes everything before it.">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem] text-[0.875rem]">
              <thead><tr className="border-b-2 border-brand/20 text-[0.75rem] text-muted-foreground"><th scope="col" className="py-2.5 text-left font-semibold">Information</th>{LEVELS.map((l) => <th key={l} scope="col" className="w-28 py-2.5 font-semibold">{l}</th>)}</tr></thead>
              <tbody>
                {INFORMATION.map(([name], row) => (
                  <tr key={name} className="border-b border-brand/12">
                    <th scope="row" className="py-3 text-left font-semibold text-brand">{name}</th>
                    {LEVELS.map((l, column) => (
                      <td key={l} className={cn("py-3 text-center transition-colors", column >= level[row] && level[row] < 3 && column < 3 && "bg-mint/70")}>
                        <input type="radio" name={`access-${row}`} aria-label={`${name}: ${l}`} checked={level[row] === column} onChange={() => setLevel((old) => old.map((v, i) => (i === row ? column : v)))} className={tick} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RulePart>

        <RulePart title="Publication standards" help="Every publication needs FINVERRA approval. These are the limits a submission must meet.">
          <div className="grid gap-x-10 gap-y-6 md:grid-cols-3">
            <fieldset>
              <legend className="text-[0.8125rem] font-semibold text-brand">Image formats</legend>
              <div className="mt-2 flex flex-wrap gap-x-6">{["JPG", "PNG", "WebP"].map((f) => <label key={f} className="flex min-h-11 items-center gap-2 text-[0.875rem]"><input type="checkbox" defaultChecked={f !== "WebP"} className={tick} />{f}</label>)}</div>
            </fieldset>
            <Field label="Largest image size (MB)" type="number" min={1} max={50} placeholder="To be decided" />
            <Field label="Most photographs per project" type="number" min={1} max={30} placeholder="To be decided" />
            <fieldset className="md:col-span-3">
              <legend className="text-[0.8125rem] font-semibold text-brand">Required project information</legend>
              <div className="mt-2 flex flex-wrap gap-x-6">{REQUIRED.map((r) => <label key={r} className="flex min-h-11 items-center gap-2 text-[0.875rem]"><input type="checkbox" defaultChecked className={tick} />{r}</label>)}</div>
            </fieldset>
          </div>
        </RulePart>

        <RulePart title="Automatic notifications" help="Which messages go out by email and which appear on the platform.">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[28rem] max-w-[40rem] text-[0.875rem]">
              <thead><tr className="border-b-2 border-brand/20 text-[0.75rem] text-muted-foreground"><th scope="col" className="py-2.5 text-left font-semibold">When</th><th scope="col" className="w-24 py-2.5 font-semibold">Email</th><th scope="col" className="w-24 py-2.5 font-semibold">Platform</th></tr></thead>
              <tbody>
                {ALERTS.map((a) => (
                  <tr key={a} className="border-b border-brand/12">
                    <th scope="row" className="py-3 text-left font-medium text-brand">{a}</th>
                    {["email", "platform"].map((by) => <td key={by} className="py-3 text-center"><input type="checkbox" defaultChecked aria-label={`${a}: ${by}`} className={tick} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RulePart>
        <div className="flex flex-wrap items-center gap-4 border-t border-brand/12 pt-8">
          <Submit>Save rules</Submit>
          <div className="max-w-sm"><Status>{note}</Status></div>
        </div>
      </form>
    </>
  );
}

const REPORTS = [
  { name: "Users", text: "Entrepreneurs and investors: registrations and verification." },
  { name: "Projects", text: "Submissions, decisions and publications." },
  { name: "Payments", text: "XENTI-PAY transactions, receipts and failed payments." },
];

export function StaffReports() {
  const [note, setNote] = useState("");
  return (
    <>
      <PageTitle eyebrow="Reporting" title={<>Reports <Accent>when you need them</Accent></>} />
      <div className={wrap}>
        <div className="grid max-w-[34rem] gap-x-8 gap-y-4 sm:grid-cols-2">
          <Field label="From" type="date" />
          <Field label="To" type="date" />
        </div>
        <ul className="mt-9 border-t border-brand/12">
          {REPORTS.map((r) => (
            <li key={r.name} className="flex flex-wrap items-center justify-between gap-4 border-b border-brand/12 py-6">
              <span><span className="block font-serif text-[2.25rem] italic leading-none text-brand">{r.name}</span><span className="mt-2 block text-[0.875rem] text-muted-foreground">{r.text}</span></span>
              <button type="button" onClick={() => setNote(`Preview: the ${r.name.toLowerCase()} report will be built from live records.`)} aria-label={`Generate the ${r.name.toLowerCase()} report`} className={rollPill("light")}><RollLabel look="light">Generate</RollLabel></button>
            </li>
          ))}
        </ul>
        <div className="mt-4"><Status>{note}</Status></div>
      </div>
    </>
  );
}
