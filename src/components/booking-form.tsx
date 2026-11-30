"use client";

import { useEffect, useState, type FormEvent } from "react";
import { API_URL, CONTACT, MEETING_TYPES } from "@/lib/content";
import { cn } from "@/lib/utils";
import { choice, field, radioDot, RollLabel, rollPill } from "./ui-bits";

const FORMATS = ["Onsite", "Virtual", "Phone Call"];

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
    <form onSubmit={submit} className="space-y-5">
      <fieldset>
        <legend className="text-[0.8125rem] font-semibold">What would you like to discuss?</legend>
        <div className="mt-2 grid gap-x-8 sm:grid-cols-2">
          {MEETING_TYPES.map((t) => (
            <label key={t.name} className={cn(choice, "border-b border-brand/10 py-3")}>
              <input type="radio" name="meeting_type" value={t.name} required className="sr-only" />
              <span aria-hidden="true" className={radioDot} />
              <span>
                <span className="block text-[0.875rem] font-semibold text-brand">{t.name}</span>
                <span className="mt-0.5 block text-[0.78125rem] leading-snug text-muted-foreground">{t.text}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-[0.8125rem] font-semibold">How should we meet?</legend>
        <div className="mt-2 flex flex-wrap gap-x-9">
          {FORMATS.map((f) => (
            <label key={f} className={cn(choice, "min-h-11 items-center text-[0.875rem] font-medium [&>span]:mt-0")}>
              <input type="radio" name="meeting_format" value={f} required className="sr-only" />
              <span aria-hidden="true" className={radioDot} />
              {f}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        <label className="text-[0.8125rem] font-semibold">
          Date
          <input type="date" name="date" required value={date} onChange={(e) => { setDate(e.target.value); setNote(null); }} ref={(el) => { if (el) el.min = localToday(); }} className={field} />
        </label>
        <label className="text-[0.8125rem] font-semibold">
          Time (Kigali)
          {API_URL ? (
            <select name="time" required disabled={!slots?.length} className={field}>
              <option value="">{!date ? "Choose a date first" : !slots ? "Loading times…" : slots.length ? "Choose a time" : "No open times this day"}</option>
              {slots?.map((s) => <option key={s}>{s}</option>)}
            </select>
          ) : (
            <input type="time" name="time" required min="09:00" max="17:00" className={field} />
          )}
        </label>
        <label className="text-[0.8125rem] font-semibold">
          Full name
          <input name="names" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="text-[0.8125rem] font-semibold">
          Phone number
          <input name="phone" type="tel" required maxLength={30} autoComplete="tel" className={field} />
        </label>
        <label className="text-[0.8125rem] font-semibold sm:col-span-2">
          Email address
          <input name="email" type="email" required maxLength={160} autoComplete="email" className={field} />
        </label>
        <label className="text-[0.8125rem] font-semibold sm:col-span-2">
          Message <span className="font-normal text-muted-foreground">(optional)</span>
          <textarea name="message" rows={3} maxLength={1800} className={cn(field, "h-auto resize-y py-2")} />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={sending} className={cn(rollPill("dark"), "disabled:opacity-60")}>
          <RollLabel>{sending ? "Sending…" : "Request appointment"}</RollLabel>
        </button>
        <p role="status" className={cn("max-w-sm text-[0.8125rem] font-medium", note?.error ? "text-red-700" : "text-accent")}>{note?.text}</p>
      </div>
    </form>
  );
}
