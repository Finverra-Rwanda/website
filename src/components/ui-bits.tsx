import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** One width everywhere, so a wide screen gets more margin instead of bigger everything. */
export const wrap = "mx-auto w-full max-w-[75rem] px-5 sm:px-8";
export const ease = "duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]";
export const h2 = "text-[1.75rem] font-medium leading-[1.14] tracking-[-0.025em] sm:text-[2.25rem]";
export const textLink = "group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand underline decoration-leaf/40 decoration-2 underline-offset-8 hover:decoration-leaf";

/** Form fields are a single underline, not a box. */
export const field = "field-line mt-1 block h-11 w-full rounded-none border-0 border-b-2 border-brand/15 bg-transparent px-0 text-[0.9375rem] font-normal text-brand transition-colors placeholder:text-brand/40 ";

/** A radio button drawn as a dot: put an sr-only input first, then a span with radioDot. */
export const choice = "group relative flex cursor-pointer items-start gap-3 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-accent";
export const radioDot = "mt-1 size-4 shrink-0 rounded-full border-2 border-brand/25 transition-all group-has-checked:border-[0.3125rem] group-has-checked:border-leaf";

/** The italic, green-to-teal word inside a heading. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="text-gradient font-serif text-[1.14em] font-normal italic tracking-normal">{children}</em>;
}

const looks = {
  dark: { pill: "bg-[linear-gradient(100deg,#023341,#0b6655)] text-white shadow-[0_0.625rem_1.5rem_-0.75rem_rgba(11,102,85,0.7)] hover:brightness-115", dot: "bg-sun text-brand" },
  sun: { pill: "bg-sun text-brand hover:brightness-95", dot: "bg-brand text-white" },
  light: { pill: "bg-white/85 text-brand ring-1 ring-inset ring-brand/12 backdrop-blur hover:bg-white", dot: "bg-brand text-white" },
};

export const rollPill = (look: keyof typeof looks) =>
  cn("group inline-flex min-h-11 items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-[0.84375rem] font-medium transition", ease, looks[look].pill);

/** Inside of a pill button: the label rolls over and the arrow turns on hover or focus. */
export function RollLabel({ children, look = "dark" }: { children: string; look?: keyof typeof looks }) {
  return (
    <>
      <span className="block h-5 overflow-hidden">
        <span className={cn("flex flex-col transition-transform group-hover:-translate-y-1/2 group-focus-visible:-translate-y-1/2", ease)}>
          <span className="h-5 leading-5">{children}</span>
          <span aria-hidden="true" className="h-5 leading-5">{children}</span>
        </span>
      </span>
      <span className={cn("grid size-8 shrink-0 place-items-center rounded-full", looks[look].dot)}>
        <ArrowRight aria-hidden="true" size="0.9375rem" className={cn("transition-transform group-hover:-rotate-45 group-focus-visible:-rotate-45", ease)} />
      </span>
    </>
  );
}

export function RollLink({ href, children, look = "dark", className }: { href: string; children: string; look?: keyof typeof looks; className?: string }) {
  return (
    <Link href={href} className={cn(rollPill(look), className)}>
      <RollLabel look={look}>{children}</RollLabel>
    </Link>
  );
}

/** Small section label: a green stroke and a few words. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-[0.8125rem] font-semibold text-leaf", className)}>
      <span aria-hidden="true" className="h-1 w-8 rounded-full bg-sun" />
      {children}
    </p>
  );
}

export function SectionHead({ label, title, children, action, center }: { label: string; title: ReactNode; children?: ReactNode; action?: ReactNode; center?: boolean }) {
  return (
    <div className={cn("reveal mb-11 flex flex-wrap items-end justify-between gap-5", center && "flex-col items-center text-center")}>
      <div className="max-w-2xl">
        <Eyebrow className={cn(center && "justify-center")}>{label}</Eyebrow>
        <h2 className={cn(h2, "mt-4")}>{title}</h2>
        {children && <p className={cn("mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-muted-foreground", center && "mx-auto")}>{children}</p>}
      </div>
      {action}
    </div>
  );
}

/** Short, quiet note for content FINVERRA has not supplied yet. Search "Pending" before launch. */
export function Pending({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-start gap-2 text-left text-[0.8125rem] italic text-muted-foreground">
      <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-leaf" />
      {children}
    </span>
  );
}

/** A photograph in a slowly morphing shape, with a dashed orbit around it. */
export function BlobPhoto({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  return (
    <div className={cn("relative mx-auto aspect-square w-full max-w-[26rem]", className)}>
      <span aria-hidden="true" className="spin-slow absolute -inset-3 rounded-[46%_54%_52%_48%] border border-dashed border-leaf/45" />
      <span aria-hidden="true" className="blob absolute inset-0 translate-x-3 translate-y-3 bg-[linear-gradient(135deg,#bdeedb,#bfe6ee)]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" className="blob relative size-full object-cover" />
    </div>
  );
}

export function PageHero({ label, title, image, children, actions }: { label: string; title: ReactNode; image: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="flutes overflow-hidden pb-16 pt-32">
      <div className={cn(wrap, "grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]")}>
        <div>
          <Eyebrow className="rise">{label}</Eyebrow>
          <h1 className="rise mt-5 text-[2.125rem] font-medium leading-[1.1] tracking-[-0.03em] [animation-delay:.08s] sm:text-[2.75rem]">{title}</h1>
          <p className="rise mt-5 max-w-lg text-[1rem] leading-relaxed text-[#2c454e] [animation-delay:.16s]">{children}</p>
          {actions && <div className="rise mt-8 flex flex-wrap items-center gap-3 [animation-delay:.24s]">{actions}</div>}
        </div>
        <BlobPhoto src={image} className="max-w-[22rem]" />
      </div>
    </section>
  );
}
