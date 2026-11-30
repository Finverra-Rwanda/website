"use client";

import { useState } from "react";
import { PRINCIPLES } from "@/lib/content";

/** Three ways of working: pick one on the left, read it on the right. */
export function PrinciplesTabs() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
      <div role="group" aria-label="How we work">
        {PRINCIPLES.map((p, i) => (
          <button key={p.title} type="button" aria-pressed={active === i} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} className="group flex w-full items-center gap-5 border-b border-brand/12 py-6 text-left">
            <em className="w-9 font-serif text-[1.875rem] italic text-brand/30 transition-colors group-aria-pressed:text-leaf">0{i + 1}</em>
            <span className="flex-1 text-[1.3125rem] font-semibold tracking-tight text-brand/45 transition-colors group-aria-pressed:text-brand sm:text-[1.625rem]">{p.title}</span>
            <span aria-hidden="true" className="h-1.5 w-0 rounded-full bg-sun transition-all duration-500 group-aria-pressed:w-12" />
          </button>
        ))}
      </div>
      {PRINCIPLES.map((p, i) => (
        <article key={p.title} hidden={active !== i} className="fade-in self-center">
          <h3 className="sr-only">{p.title}</h3>
          <p className="text-[1.25rem] font-medium leading-[1.5] tracking-tight text-brand">{p.lead}</p>
          {p.body.map((t) => <p key={t} className="mt-4 text-[0.90625rem] leading-[1.75] text-muted-foreground">{t}</p>)}
        </article>
      ))}
    </div>
  );
}
