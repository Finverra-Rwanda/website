"use client";

/* eslint-disable @next/next/no-img-element */
import { Camera, Check, SendHorizontal } from "lucide-react";
import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { PROFILE_ITEMS } from "@/lib/portal";
import { cn } from "@/lib/utils";
import { choice, field, radioDot, wrap } from "../ui-bits";
import { Field, PasswordField, Status, Submit } from "./ui";

// Every form uses method="dialog": outside a dialog the browser then sends nothing, even before React has loaded.
// portal-safety.test.ts keeps it that way.

/** One part of a long form: its name on the left, fields on the right, a hairline above. */
export function Part({ title, help, children }: { title: string; help: string; children: ReactNode }) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id} className="grid gap-5 border-t border-brand/12 py-8 md:grid-cols-[13rem_1fr] md:gap-10">
      <div>
        <h2 id={id} className="text-[1.0625rem] font-semibold tracking-tight text-brand">{title}</h2>
        <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted-foreground">{help}</p>
      </div>
      <div className="grid content-start gap-x-8 gap-y-5 sm:grid-cols-2">{children}</div>
    </div>
  );
}

export function Radios({ legend, name, options, value, onChange }: { legend: string; name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="text-[0.8125rem] font-semibold text-brand">{legend}</legend>
      <div className="mt-1 flex flex-wrap gap-x-8">
        {options.map((o) => (
          <label key={o} className={cn(choice, "min-h-11 items-center text-[0.875rem] font-medium [&>span]:mt-0")}>
            <input type="radio" name={name} required checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            <span aria-hidden="true" className={radioDot} />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const PROVINCES = ["Kigali City", "Eastern Province", "Northern Province", "Southern Province", "Western Province"];
const PLACES = ["district", "sector", "cell", "village"] as const;
const EMPTY = { dob: "", gender: "", nationality: "", province: "", district: "", sector: "", cell: "", village: "", idType: "", idNumber: "" };

export function ProfileForm() {
  const [v, setV] = useState(EMPTY);
  const [photo, setPhoto] = useState("");
  const [note, setNote] = useState("");
  const set = (key: keyof typeof EMPTY) => (value: string) => { setV((old) => ({ ...old, [key]: value })); setNote(""); };
  const on = (key: keyof typeof EMPTY) => ({ value: v[key], onChange: (e: { target: { value: string } }) => set(key)(e.target.value) });
  const has = (...keys: (keyof typeof EMPTY)[]) => keys.every((k) => v[k].trim());
  const done = [!!photo, has("dob", "gender"), has("nationality"), has("province", ...PLACES), has("idType", "idNumber")];

  // the picture is only shown back from this browser; it is never uploaded
  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo); }, [photo]);

  const submit = (e: FormEvent) => { e.preventDefault(); setNote("Preview: nothing was sent. On the live platform, FINVERRA reviews your profile before you continue."); };

  return (
    <div className={cn(wrap, "grid items-start gap-12 lg:grid-cols-[1fr_16rem]")}>
      <form method="dialog" onSubmit={submit} className="order-2 lg:order-1">
        <Part title="Photo" help="A clear, front-facing, passport-style picture.">
          <label className="group flex cursor-pointer items-center gap-5 sm:col-span-2">
            <span className="relative grid size-28 shrink-0 place-items-center overflow-hidden rounded-full bg-mint text-leaf ring-2 ring-dashed ring-leaf/40 transition group-hover:ring-leaf group-has-focus-visible:outline-2 group-has-focus-visible:outline-offset-4 group-has-focus-visible:outline-accent">
              {photo ? <img src={photo} alt="Your chosen photo" className="size-full object-cover" /> : <Camera aria-hidden="true" strokeWidth={1.5} className="size-8" />}
              <input type="file" accept="image/*" required onChange={(e) => { const file = e.target.files?.[0]; setPhoto(file ? URL.createObjectURL(file) : ""); setNote(""); }} className="absolute inset-0 cursor-pointer opacity-0" />
            </span>
            <span className="text-[0.875rem] font-semibold text-leaf underline underline-offset-4">{photo ? "Change photo" : "Choose a photo"}</span>
          </label>
        </Part>
        <Part title="About you" help="As written on your ID.">
          <div>
            <label htmlFor="dob" className="text-[0.8125rem] font-semibold text-brand">Date of birth</label>
            <input id="dob" type="date" required ref={(el) => { if (el) el.max = new Date().toISOString().slice(0, 10); }} className={field} {...on("dob")} />
          </div>
          <Radios legend="Gender" name="gender" options={["Female", "Male"]} value={v.gender} onChange={set("gender")} />
          <Field label="Nationality" required maxLength={60} className="sm:col-span-2" {...on("nationality")} />
        </Part>
        <Part title="Address" help="Your full address in Rwanda.">
          <div>
            <label htmlFor="province" className="text-[0.8125rem] font-semibold text-brand">Province</label>
            <select id="province" required className={field} {...on("province")}>
              <option value="">Choose a province</option>
              {PROVINCES.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
          {PLACES.map((p) => <Field key={p} label={p[0].toUpperCase() + p.slice(1)} required maxLength={60} {...on(p)} />)}
        </Part>
        <Part title="Identification" help="Used to confirm who you are.">
          <div className="sm:col-span-2"><Radios legend="ID type" name="id-type" options={["National ID", "Passport"]} value={v.idType} onChange={set("idType")} /></div>
          <Field label="ID number" required maxLength={32} autoComplete="off" {...on("idNumber")} />
          <Field label="Copy of your ID" type="file" accept=".pdf,image/*" hint="PDF or photo" />
        </Part>
        <div className="flex flex-wrap items-center gap-4 border-t border-brand/12 pt-8">
          <Submit>Submit for verification</Submit>
          <div className="max-w-sm"><Status>{note}</Status></div>
        </div>
      </form>

      <ProgressRing items={PROFILE_ITEMS.map((p) => p.title)} done={done} />
    </div>
  );
}

/** A ring that fills as the parts of a long form are completed, with the parts listed under it. */
export function ProgressRing({ items, done }: { items: string[]; done: boolean[] }) {
  const count = done.filter(Boolean).length;
  return (
    <aside className="order-1 text-center lg:sticky lg:top-28 lg:order-2">
      <div className="relative mx-auto size-36">
        <svg viewBox="0 0 100 100" aria-hidden="true" className="size-full -rotate-90">
          <circle cx="50" cy="50" r="44" fill="none" stroke="#023341" strokeOpacity=".1" strokeWidth="7" />
          <circle cx="50" cy="50" r="44" fill="none" stroke="#11805f" strokeWidth="7" strokeLinecap="round" pathLength={100} strokeDasharray={`${(count / done.length) * 100} 100`} className="transition-[stroke-dasharray] duration-500" opacity={count ? 1 : 0} />
        </svg>
        <p className="absolute inset-0 grid place-content-center text-[1.75rem] font-semibold tracking-tight text-brand">{count}<span className="text-[0.875rem] font-medium text-muted-foreground">of {done.length} done</span></p>
      </div>
      <ul className="mx-auto mt-5 w-fit space-y-2 text-left">
        {items.map((title, i) => (
          <li key={title} className={cn("flex items-center gap-2.5 text-[0.8125rem]", done[i] ? "font-semibold text-brand" : "text-muted-foreground")}>
            <span aria-hidden="true" className={cn("grid size-4 place-items-center rounded-full", done[i] ? "bg-leaf text-white" : "ring-2 ring-inset ring-brand/20")}>{done[i] && <Check className="size-3" />}</span>
            {title}<span className="sr-only">{done[i] ? " (done)" : " (to do)"}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

const MAX_WORDS = 250;
const wordCount = (text: string) => (text.trim() ? text.trim().split(/\s+/).length : 0);
const AFTER = ["FINVERRA reviews your project. Allow 24 hours.", "You receive a Project Registration document with a unique Project Identification Number.", "Once authorised, you add photos and send the publication for approval."];

export function ProjectForm() {
  const [text, setText] = useState("");
  const [note, setNote] = useState("");
  const words = wordCount(text);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setNote(words > MAX_WORDS ? `Please keep the description to ${MAX_WORDS} words.` : "Preview: nothing was sent to FINVERRA.");
  };
  return (
    <div className={cn(wrap, "grid items-start gap-12 lg:grid-cols-[1fr_16rem]")}>
      <form method="dialog" onSubmit={submit}>
        <Part title="The project" help="What it is and where it stands.">
          <Field label="Project name" required maxLength={120} className="sm:col-span-2" />
          <Field label="Sector" required maxLength={60} list="sectors" />
          <Field label="Business stage" required maxLength={60} list="stages" />
          <Field label="Location" required maxLength={120} className="sm:col-span-2" />
          <datalist id="sectors">{["Agri-Business", "Education", "Electronic", "Medical Health"].map((s) => <option key={s} value={s} />)}</datalist>
          <datalist id="stages">{["Prototype", "Startup"].map((s) => <option key={s} value={s} />)}</datalist>
        </Part>
        <Part title="Description" help="Short and clear. This can become your public project card.">
          <div className="sm:col-span-2">
            <label htmlFor="description" className="text-[0.8125rem] font-semibold text-brand">What does the project do?</label>
            <textarea id="description" required rows={4} maxLength={2000} value={text} onChange={(e) => { setText(e.target.value); setNote(""); }} aria-describedby="words" className={cn(field, "h-auto resize-y py-2")} />
            <p id="words" className={cn("mt-1 text-[0.75rem]", words > MAX_WORDS ? "font-semibold text-red-700" : "text-muted-foreground")}>{words} of {MAX_WORDS} words</p>
          </div>
        </Part>
        <Part title="Funding" help="Kept off the public project card on this website.">
          <Field label="Funding needed" required maxLength={60} placeholder="Amount and currency" />
          <Field label="Expected return" maxLength={60} hint="Optional" />
        </Part>
        <div className="flex flex-wrap items-center gap-4 border-t border-brand/12 pt-8">
          <Submit>Submit to FINVERRA</Submit>
          <div className="max-w-sm"><Status>{note}</Status></div>
        </div>
      </form>
      <aside className="lg:sticky lg:top-28">
        <h2 className="text-[0.875rem] font-bold text-brand">After you submit</h2>
        <ol className="relative mt-4">
          <li aria-hidden="true" className="absolute bottom-4 left-[0.8125rem] top-4 w-0.5 bg-brand/15" />
          {AFTER.map((step, i) => (
            <li key={step} className="relative flex gap-3.5 pb-5 last:pb-0">
              <span aria-hidden="true" className="z-10 grid size-7 shrink-0 place-items-center rounded-full bg-white text-[0.75rem] font-bold text-brand ring-2 ring-sun">{i + 1}</span>
              <span className="text-[0.8125rem] leading-relaxed text-muted-foreground">{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 border-l-4 border-sun pl-3 text-[0.78125rem] leading-relaxed text-brand">These fields are a draft until they are matched with FINVERRA’s application form.</p>
      </aside>
    </div>
  );
}

export function PasswordForm() {
  const [next, setNext] = useState("");
  const [again, setAgain] = useState("");
  const [note, setNote] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setNote(next !== again ? "The two new passwords do not match." : "Preview: nothing was changed. To change a real password, open the current platform.");
  };
  return (
    <div className={wrap}>
      <form method="dialog" onSubmit={submit} className="max-w-[25rem] space-y-6">
        <PasswordField label="Current password" required maxLength={128} />
        <PasswordField label="New password" required minLength={8} maxLength={128} hint="At least 8 characters" value={next} onChange={(e) => { setNext(e.target.value); setNote(""); }} />
        <PasswordField label="Repeat new password" required maxLength={128} value={again} onChange={(e) => { setAgain(e.target.value); setNote(""); }} />
        <Submit>Change password</Submit>
        <Status>{note}</Status>
      </form>
    </div>
  );
}

const QUESTIONS = ["How long does verification take?", "Which fees will I pay?", "Which documents do I need?"];

export function Messenger() {
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState<string[]>([]);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setSent((old) => [...old, draft.trim()]);
    setDraft("");
  };
  return (
    <div className={wrap}>
      <div className="flex items-center gap-4 border-y border-brand/12 py-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white ring-2 ring-sun"><img src="/logo-mark.png" alt="" className="size-8 object-contain" /></span>
        <p className="text-[1rem] font-semibold text-brand">FINVERRA support<span className="block text-[0.8125rem] font-normal text-muted-foreground">Ask about applications, fees, verification or anything else. An administrator replies here.</span></p>
      </div>
      <div role="log" aria-label="Conversation" className="flex min-h-[18rem] flex-col justify-end gap-3 py-6">
        {sent.length === 0 ? (
          <div className="my-auto text-center">
            <p className="font-serif text-[1.75rem] italic text-brand">How can we help?</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-x-7 gap-y-1">
              {QUESTIONS.map((q) => <li key={q}><button type="button" onClick={() => setDraft(q)} className="min-h-11 border-b-[3px] border-sun text-[0.875rem] font-semibold text-brand hover:border-leaf">{q}</button></li>)}
            </ul>
          </div>
        ) : (
          sent.map((message, i) => (
            <p key={i} className="fade-in ml-auto max-w-[80%] whitespace-pre-wrap break-words rounded-[1.25rem] rounded-br-sm bg-brand px-4 py-2.5 text-[0.875rem] text-white">
              {message}<span className="mt-1 block text-right text-[0.6875rem] text-white/70">Preview: not sent</span>
            </p>
          ))
        )}
      </div>
      <form method="dialog" onSubmit={submit} className="flex items-end gap-3 border-t border-brand/12 pt-4">
        <label htmlFor="message" className="sr-only">Your message to FINVERRA</label>
        <textarea id="message" rows={1} maxLength={1000} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} placeholder="Type your question or message…" className={cn(field, "mt-0 h-auto min-h-11 flex-1 resize-none py-2.5")} />
        <button type="submit" disabled={!draft.trim()} aria-label="Send message" className="grid size-11 shrink-0 place-items-center rounded-full bg-sun text-brand transition disabled:bg-brand/10 disabled:text-brand/40"><SendHorizontal aria-hidden="true" className="size-[1.125rem]" /></button>
      </form>
    </div>
  );
}
