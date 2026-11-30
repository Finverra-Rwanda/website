"use client";

import Link from "next/link";
import { useState } from "react";
import { ACCOUNTS, accountUrl } from "@/lib/content";
import { rollPill, RollLabel } from "./ui-bits";
import { WavePath } from "./wave-path";

/** Choose a role and the path redraws with that journey. */
export function HowItWorks() {
  const [active, setActive] = useState(0);
  return (
    <>
      <div role="tablist" aria-label="Choose your role" className="mb-10 flex justify-center gap-10 lg:mb-2">
        {ACCOUNTS.map((a, i) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            id={`tab-${a.id}`}
            aria-selected={active === i}
            aria-controls={`panel-${a.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              const next = 1 - i;
              setActive(next);
              document.getElementById(`tab-${ACCOUNTS[next].id}`)?.focus();
            }}
            className="group relative min-h-12 text-[1.125rem] font-semibold tracking-tight text-brand/40 transition-colors aria-selected:text-brand sm:text-[1.375rem]"
          >
            I’m an <em className="font-serif text-[1.22em] font-normal italic">{a.title.toLowerCase()}</em>
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 rounded-full bg-sun transition-transform duration-500 group-aria-selected:scale-x-100" />
          </button>
        ))}
      </div>
      {ACCOUNTS.map((a, i) => (
        <div key={a.id} role="tabpanel" id={`panel-${a.id}`} aria-labelledby={`tab-${a.id}`} hidden={active !== i} className="fade-in">
          {active === i && <WavePath items={a.steps} />}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
            <p className="text-[0.9375rem] font-medium">{a.summary}</p>
            <Link href={accountUrl(a.id, "signup")} className={rollPill("dark")}><RollLabel>{`Create ${a.title.toLowerCase()} account`}</RollLabel></Link>
            <Link href={accountUrl(a.id, "login")} className="inline-flex min-h-11 items-center text-[0.84375rem] font-semibold text-leaf underline underline-offset-4">Sign in</Link>
          </div>
        </div>
      ))}
    </>
  );
}
