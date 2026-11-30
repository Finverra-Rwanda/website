"use client";

import { Check, Lock } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { RollLink } from "./ui-bits";

const LEVELS = [
  { name: "Public", note: "Open to everyone" },
  { name: "Free trial", note: "3 to 6 days after verification" },
  { name: "Full access", note: "Paid online via XENTI-PAY" },
];
// [feature, first level that includes it]
const FEATURES: [string, number][] = [
  ["Public project information", 0],
  ["Selected project information", 1],
  ["Projects matched to your sectors and interests", 1],
  ["Alerts when new projects are published", 1],
  ["Detailed project information", 2],
  ["Payment receipts and transaction history", 2],
];
// ring diameter as % of the figure; rings share a bottom edge so each label has room
const SIZE = [46, 73, 100];

/** Each level of access is a wider circle around the one before it. */
export function AccessRings({ action = { href: "/join#investor", label: "Become an investor" } }: { action?: { href: string; label: string } }) {
  const [level, setLevel] = useState(0);
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div role="group" aria-label="Choose an access level" className="relative mx-auto aspect-square w-full max-w-[27rem]">
        {[2, 1, 0].map((i) => (
          <button
            key={LEVELS[i].name}
            type="button"
            aria-pressed={level === i}
            onClick={() => setLevel(i)}
            className={cn("absolute bottom-0 left-1/2 flex aspect-square -translate-x-1/2 justify-center rounded-full border-2 transition-all duration-500", i === 0 ? "items-center" : "items-start pt-[5%]", i <= level ? "border-white bg-[#22b886]/30 text-brand" : "border-dashed border-leaf/40 bg-white/40 text-brand/50 hover:bg-mint")}
            style={{ width: `${SIZE[i]}%` }}
          >
            <span className="text-[0.875rem] font-bold sm:text-[1rem]">{LEVELS[i].name}</span>
          </button>
        ))}
      </div>
      <div>
        <div aria-live="polite">
          <p className="text-gradient font-serif text-[2.5rem] italic leading-none">{LEVELS[level].name}</p>
          <p className="mt-2 text-[0.90625rem] text-muted-foreground">{LEVELS[level].note}</p>
        </div>
        <ul className="mt-6">
          {FEATURES.map(([feature, from]) => {
            const included = level >= from;
            return (
              <li key={feature} className={cn("flex items-center gap-3 border-t border-brand/12 py-3.5 text-[0.90625rem] transition-colors", included ? "font-medium text-brand" : "text-brand/40")}>
                {included ? <Check aria-hidden="true" size="1.0625rem" className="shrink-0 text-leaf" /> : <Lock aria-hidden="true" size="0.9375rem" className="shrink-0" />}
                {feature}<span className="sr-only">: {included ? "included" : "not included"}</span>
              </li>
            );
          })}
        </ul>
        <div className="mt-6"><RollLink href={action.href}>{action.label}</RollLink></div>
      </div>
    </div>
  );
}
