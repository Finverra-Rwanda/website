"use client";

import { useEffect, useState, type FormEvent } from "react";
import { API_URL, CONTACT } from "@/lib/content";
import { cn } from "@/lib/utils";
import { btnSun } from "./ui-bits";

const TYPES = ["Business Consultation", "Investment Discussion", "Project Evaluation", "Partnership Meeting"];
const FORMATS = ["Onsite", "Virtual", "Phone Call"];

// an inline blank in a sentence: just an underline that turns yellow when active
const blank = "mx-1 inline-block min-h-12 max-w-full rounded-none border-0 border-b-[3px] border-white/35 bg-transparent px-1 align-baseline font-bold text-sun outline-offset-4 placeholder:font-normal placeholder:text-white/40 focus:border-sun [color-scheme:dark]";

const localToday = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

export function BookingForm() {
  const [date, setDate] = useState("");
  const [found, setFound] = useState<{ date: string; times: string[] } | null>(null);
  const [sending, setSending] = useState(false);
  const [note, setNote] = useState<{ text: string; error?: boolean } | null>(null);
  const slots = found && found.date === date ? found.times : null;

  // With a live API, only the times staff have opened can be chosen.
  useEffect(() => {
    if (!API_URL || !date) return;
    const abort = new AbortController();
    fetch(`${API_URL}/appointment-availability?date=${encodeURIComponent(date)}`, { signal: abort.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        const list: { slot_time?: unknown; status?: unknown }[] = data?.available_slots ?? data?.slots ?? [];
        const times = list.filter((s) => s.status === "available" && typeof s.slot_time === "string").map((s) => String(s.slot_time).slice(0, 5));
        setFound({ date, times: [...new Set(times)] });
      })
      .catch(() => {
        if (!abort.signal.aborted) setNote({ text: `We could not load open times. Please call ${CONTACT.phone}.`, error: true });
      });
    return () => abort.abort();
  }, [date]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if ((values.message ?? "").trim().split(/\s+/).length > 250) {
      return setNote({ text: "Please keep your message under 250 words.", error: true });
    }

    if (!API_URL) {
      // No server connected: hand the request to the visitor's email app and say so plainly.
      const day = new Date(`${values.date}T00:00`).getDay();
      if (day === 0 || day === 6) return setNote({ text: "Please choose a weekday (Monday to Friday).", error: true });
      const body = Object.entries(values).map(([k, v]) => `${k.replace("_", " ")}: ${v}`).join("\n");
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Appointment request: ${values.meeting_type}`)}&body=${encodeURIComponent(body)}`;
      return setNote({ text: `Your email app should open with the request filled in. Press send to finish, or call ${CONTACT.phone}.` });
    }

    setSending(true);
    setNote(null);
    try {
      const res = await fetch(`${API_URL}/book-appointment`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = await res.json().catch(() => null);
      if (!res.ok || data?.success !== true) throw new Error(data?.message);
      form.reset();
      setDate("");
      setNote({ text: "Request received. Our reception team will review it and email you once it is confirmed." });
    } catch (err) {
      setNote({ text: (err as Error).message || `Your request was not sent. Please try again or call ${CONTACT.phone}.`, error: true });
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={submit}>
      {/* the booking form reads as one sentence the visitor completes */}
      <div className="font-display text-[clamp(1.35rem,2.9vw,2.25rem)] font-medium leading-[2.35] text-white">
        Hello FINVERRA, I’d like a
        <select name="meeting_type" required defaultValue="" aria-label="Meeting type" className={blank}>
          <option value="" disabled>kind of meeting</option>
          {TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
        <select name="meeting_format" required defaultValue="" aria-label="Meeting format" className={blank}>
          <option value="" disabled>how we meet</option>
          {FORMATS.map((f) => <option key={f}>{f}</option>)}
        </select>
        on
        <input type="date" name="date" required aria-label="Date" value={date} onChange={(e) => { setDate(e.target.value); setNote(null); }} ref={(el) => { if (el) el.min = localToday(); }} className={cn(blank, "w-[8.4em]")} />
        at
        {API_URL ? (
          <select name="time" required aria-label="Time" disabled={!slots?.length} className={blank}>
            <option value="">{!date ? "choose a date first" : !slots ? "loading times…" : slots.length ? "choose a time" : "no open times"}</option>
            {slots?.map((s) => <option key={s}>{s}</option>)}
          </select>
        ) : (
          <input type="time" name="time" required aria-label="Time" min="09:00" max="17:00" className={cn(blank, "w-[6.2em]")} />
        )}
        . My name is
        <input name="names" required maxLength={120} autoComplete="name" placeholder="your full name" aria-label="Full name" className={cn(blank, "w-[11em]")} />
        and you can reach me on
        <input name="phone" type="tel" required maxLength={30} autoComplete="tel" placeholder="phone number" aria-label="Phone number" className={cn(blank, "w-[9em]")} />
        or at
        <input name="email" type="email" required maxLength={160} autoComplete="email" placeholder="email address" aria-label="Email address" className={cn(blank, "w-[13em]")} />.
      </div>
      <label className="mt-6 block text-base text-white/70">
        Anything else we should know? (optional)
        <textarea name="message" rows={2} maxLength={1800} className="mt-2 block w-full max-w-3xl border-0 border-b-[3px] border-white/35 bg-transparent py-2 text-lg text-white focus:border-sun" />
      </label>
      <div className="mt-10 flex flex-wrap items-center gap-6">
        <button type="submit" disabled={sending} className={cn(btnSun, "px-10 text-lg disabled:opacity-60")}>{sending ? "Sending…" : "Request appointment"}</button>
        <p role="status" className={cn("max-w-md text-sm font-medium", note?.error ? "text-red-300" : "text-sun")}>{note?.text}</p>
      </div>
    </form>
  );
}
