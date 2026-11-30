"use client";

import { useState } from "react";
import { SERVICE_QUESTIONS, SERVICES } from "@/lib/content";
import { cn } from "@/lib/utils";
import { BlobPhoto, RollLink } from "./ui-bits";

/** Two names, one stage: choose a service and the picture and details change with it. */
export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const service = SERVICES[active];
  return (
    <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <div role="group" aria-label="Choose a service">
          {SERVICES.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className="group flex w-full items-center gap-5 border-b border-brand/10 py-5 text-left"
            >
              <span aria-hidden="true" className="h-10 w-1.5 shrink-0 rounded-full bg-brand/10 transition-all duration-500 group-aria-pressed:h-14 group-aria-pressed:bg-sun" />
              <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4">
                <span className="text-[1.5rem] font-semibold tracking-tight text-brand/40 transition-colors group-aria-pressed:text-brand sm:text-[2.125rem]">{s.name}</span>
                <em className="font-serif text-[1.375rem] italic text-leaf opacity-0 transition-opacity duration-500 group-aria-pressed:opacity-100">“{s.meaning}”</em>
              </span>
            </button>
          ))}
        </div>
        <div key={service.slug} className="fade-in">
          <p className="mt-7 text-[0.9375rem] leading-relaxed text-muted-foreground">
            <em lang="rw">{service.word}</em> is Kinyarwanda for “{service.meaning}”. Your guide to the {service.name} covers:
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5">
            {SERVICE_QUESTIONS.map((q) => (
              <li key={q} className="flex items-center gap-2 text-[0.84375rem] font-medium"><span aria-hidden="true" className="size-1.5 rounded-full bg-leaf" />{q}</li>
            ))}
          </ul>
          <RollLink href={`/services#${service.slug}`} className="mt-8">{`Explore ${service.word}`}</RollLink>
        </div>
      </div>
      <div className="relative">
        {SERVICES.map((s, i) => (
          <div key={s.slug} aria-hidden={active !== i} className={cn("transition-all duration-700", i ? "absolute inset-0" : "", active === i ? "opacity-100" : "scale-90 rotate-6 opacity-0")}>
            <BlobPhoto src={s.image} />
          </div>
        ))}
      </div>
    </div>
  );
}
