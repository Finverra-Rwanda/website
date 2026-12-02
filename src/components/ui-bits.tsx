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
  return <em className="accent-mark text-gradient font-serif text-[1.14em] font-normal italic tracking-normal">{children}</em>;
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

/**
 * A real photograph behind a page opening, under a deep teal tint that is darkest on the left
 * (at the top on phones), so white text reads clearly and the picture still shows on the right.
 */
export function PhotoBackdrop({ src, position = "center" }: { src: string; position?: string }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-brand">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" fetchPriority="high" className="kenburns size-full object-cover" style={{ objectPosition: position }} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,34,43,0.92),rgba(2,51,65,0.78)_55%,rgba(2,34,43,0.9))] lg:bg-[linear-gradient(100deg,rgba(2,30,38,0.97)_0%,rgba(2,51,65,0.86)_38%,rgba(2,51,65,0.35)_72%,rgba(2,51,65,0.2)_100%)]" />
      {/* a warm glow and a mint glow give the tint some depth */}
      <div className="absolute -left-40 top-1/4 size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(34,192,138,0.28),transparent_65%)]" />
      <div className="absolute -bottom-40 right-1/4 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(255,236,0,0.12),transparent_65%)]" />
      <div className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
    </div>
  );
}

export function PageHero({ label, title, image, children, actions, position }: { label: string; title: ReactNode; image: string; children: ReactNode; actions?: ReactNode; position?: string }) {
  return (
    <section className="on-dark relative isolate overflow-hidden pb-24 pt-40 text-white lg:pb-28 lg:pt-48">
      <PhotoBackdrop src={image} position={position} />
      <div className={wrap}>
        <div className="max-w-[36rem]">
          <p className="rise inline-flex items-center gap-2.5 rounded-full bg-white/10 py-1.5 pl-2 pr-4 text-[0.8125rem] font-medium text-white/90 ring-1 ring-white/15 backdrop-blur">
            <span aria-hidden="true" className="size-2 rounded-full bg-sun shadow-[0_0_0_0.25rem_rgba(255,236,0,0.25)]" />{label}
          </p>
          <h1 className="rise mt-6 text-[2.25rem] font-medium leading-[1.08] tracking-[-0.035em] [animation-delay:.08s] sm:text-[3.25rem]">{title}</h1>
          <p className="rise mt-5 max-w-md text-[1rem] leading-relaxed text-white/80 [animation-delay:.16s]">{children}</p>
          {actions && <div className="rise mt-8 flex flex-wrap items-center gap-3 [animation-delay:.24s]">{actions}</div>}
        </div>
      </div>
      {/* a soft curve where the photo meets the page */}
      <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-10 w-full text-white lg:h-14"><path d="M0 60 C 480 0, 960 0, 1440 60 Z" fill="currentColor" /></svg>
    </section>
  );
}
