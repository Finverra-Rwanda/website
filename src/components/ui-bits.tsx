import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AfricaArt } from "./africa-art";

// "facet" cuts two corners, echoing the pieces in the logo
const btn = "inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-3 font-display text-base font-bold transition";
export const btnSun = cn(btn, "facet bg-sun text-teal-900 hover:bg-white");
export const btnTeal = cn(btn, "facet bg-teal-900 text-white hover:bg-teal-700");
export const textLink = "inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-2 underline-offset-8 decoration-sun hover:decoration-current";
export const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";
export const display = "font-display font-extrabold tracking-[-0.03em] leading-[0.95]";

export function Heading({ eyebrow, title, children, center, className }: { eyebrow: string; title: string; children?: ReactNode; center?: boolean; className?: string }) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      <p className={cn("flex items-center gap-2.5 text-sm font-semibold", center && "justify-center")}>
        <span aria-hidden="true" className="tri size-3 bg-current" />{eyebrow}
      </p>
      <h2 className={cn(display, "mt-4 text-[clamp(2.5rem,6vw,4.5rem)]")}>{title}</h2>
      {children && <p className={cn("mt-5 max-w-xl text-lg leading-relaxed opacity-75", center && "mx-auto")}>{children}</p>}
    </div>
  );
}

/** Marker for content FINVERRA has not supplied yet. Search "Pending" before launch. */
export function Pending({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-start gap-3 text-left text-base italic opacity-80">
      <span aria-hidden="true" className="tri mt-1.5 size-3 shrink-0 bg-current" />
      <span>Coming soon: {children}</span>
    </span>
  );
}

/** Inner-page opening: oversized title beside the logo pieces filled with a photograph. */
export function PageHero({ eyebrow, title, photo, children }: { eyebrow: string; title: ReactNode; photo: string; children?: ReactNode }) {
  return (
    <section className="on-dark facet-bottom relative overflow-hidden bg-teal-900 pb-16 pt-32 text-white lg:pt-36">
      <div className="mx-auto grid max-w-[90rem] items-center gap-10 px-5 sm:px-10 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5 text-sm font-semibold text-sun"><span aria-hidden="true" className="tri size-3 bg-current" />{eyebrow}</p>
          <h1 className={cn(display, "mt-5 text-[clamp(2.75rem,7vw,6.25rem)]")}>{title}</h1>
          {children && <p className="mt-7 max-w-lg text-lg leading-relaxed text-white/75">{children}</p>}
        </div>
        <AfricaArt photo={photo} className="mx-auto h-auto w-full max-w-[18rem] lg:max-w-[25rem]" />
      </div>
    </section>
  );
}
