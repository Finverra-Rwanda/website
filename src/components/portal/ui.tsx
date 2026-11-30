"use client";

import { Eye, EyeOff } from "lucide-react";
import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { field, RollLabel, rollPill } from "../ui-bits";

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string };

export function Field({ label, hint, className, ...props }: InputProps) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="text-[0.8125rem] font-semibold text-brand">{label}</label>
      <input id={id} aria-describedby={hint ? `${id}-hint` : undefined} className={field} {...props} />
      {hint && <p id={`${id}-hint`} className="mt-1 text-[0.75rem] text-muted-foreground">{hint}</p>}
    </div>
  );
}

// autoComplete stays off while this is a preview, so password managers do not store test entries.
export function PasswordField({ label, hint, className, ...props }: InputProps) {
  const id = useId();
  const [shown, setShown] = useState(false);
  const Icon = shown ? EyeOff : Eye;
  return (
    <div className={className}>
      <label htmlFor={id} className="text-[0.8125rem] font-semibold text-brand">{label}</label>
      <div className="relative">
        <input id={id} type={shown ? "text" : "password"} autoComplete="off" aria-describedby={hint ? `${id}-hint` : undefined} className={cn(field, "pr-11")} {...props} />
        <button type="button" onClick={() => setShown(!shown)} aria-label={shown ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`} aria-pressed={shown} className="absolute bottom-0 right-0 grid size-11 place-items-center rounded-full text-brand/55 hover:text-brand">
          <Icon aria-hidden="true" className="size-[1.125rem]" />
        </button>
      </div>
      {hint && <p id={`${id}-hint`} className="mt-1 text-[0.75rem] text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function Submit({ children, className }: { children: string; className?: string }) {
  return (
    <button type="submit" className={cn(rollPill("dark"), "justify-between", className)}>
      <RollLabel>{children}</RollLabel>
    </button>
  );
}

/** A quiet line under a form that says what happened. */
export function Status({ children }: { children: ReactNode }) {
  return <p role="status" className="text-[0.8125rem] font-medium text-accent">{children}</p>;
}
