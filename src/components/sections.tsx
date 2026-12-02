import { ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";
import { FAQ, PRODUCTS } from "@/lib/content";
import { cn } from "@/lib/utils";
import { rollPill, RollLabel, RollLink } from "./ui-bits";

/** The front page shows the brands only; each one opens its full presentation on Our Products. */
export function BrandStrip() {
  const looks = [
    { card: "on-dark bg-[linear-gradient(140deg,#023341,#05505a_55%,#0b6655)] text-white", kind: "text-[#9af0d0]", ring: "ring-white/10", glow: "bg-[radial-gradient(circle,rgba(34,192,138,0.45),transparent_65%)]", arrow: "bg-sun text-brand", mark: "/logo-finverra.png" },
    { card: "bg-[linear-gradient(140deg,#fffbd1,#fff6a3_45%,#e9f7d8)] text-brand", kind: "text-leaf", ring: "ring-brand/10", glow: "bg-[radial-gradient(circle,rgba(255,236,0,0.55),transparent_65%)]", arrow: "bg-brand text-white", mark: "" },
  ];
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {PRODUCTS.map((p, i) => {
        const l = looks[i % looks.length];
        return (
          <li key={p.slug} className="reveal">
            <Link href={`/our-projects#${p.slug}`} className={cn("group relative isolate flex min-h-[19rem] flex-col overflow-hidden rounded-[2rem] p-8 ring-1 transition duration-700 hover:-translate-y-1.5 hover:shadow-[0_2rem_3.5rem_-2rem_rgba(2,51,65,0.6)] sm:p-10", l.card, l.ring)}>
              <span aria-hidden="true" className={cn("absolute -right-24 -top-24 -z-10 size-80 rounded-full transition-transform duration-1000 group-hover:scale-125", l.glow)} />
              {/* fine diagonal lines, a quiet echo of the logo's facets */}
              <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(125deg,currentColor_0,currentColor_1px,transparent_1px,transparent_2.25rem)] opacity-[0.05]" />
              <div className="flex items-start justify-between gap-4">
                {l.mark
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={l.mark} alt="" className="h-14 w-auto" />
                  : <p aria-hidden="true" className="leading-[0.95]"><span className="block text-[1.875rem] font-semibold tracking-[-0.04em]">CEO’s Summit</span><em className="font-serif text-[1.5rem] text-leaf">Forum</em></p>}
                <span aria-hidden="true" className={cn("grid size-12 shrink-0 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110", l.arrow)}><ArrowUpRight size="1.25rem" /></span>
              </div>
              <div className="mt-auto pt-10">
                <em className={cn("font-serif text-[1.25rem] italic", l.kind)}>{p.kind}</em>
                <h3 className="mt-1 max-w-sm text-[1.5rem] font-semibold leading-tight tracking-tight">{p.name}</h3>
                <span className="mt-4 inline-flex items-center gap-2 text-[0.8125rem] font-semibold opacity-80 transition-opacity group-hover:opacity-100">
                  Read more on Our Products<span className="sr-only">: {p.name}</span>
                  <span aria-hidden="true" className="h-px w-6 bg-current transition-all duration-500 group-hover:w-12" />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Products side by side with their pictures: a circle for the platform, an arch for the summit. */
export function ProductShowcase() {
  return (
    <div className="space-y-24">
      {PRODUCTS.map((p) => {
        const summit = p.slug === "summit";
        return (
          <article key={p.name} id={p.slug} className="reveal grid scroll-mt-28 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className={cn("group relative mx-auto w-full", summit ? "max-w-[24rem] lg:order-2" : "max-w-[28rem]")}>
              <span aria-hidden="true" className={cn("absolute inset-0 -rotate-6 bg-[linear-gradient(135deg,#c4f0dd,#c3e9f1)] transition-transform duration-700 group-hover:rotate-0", summit ? "rounded-b-[3rem] rounded-t-full" : "rounded-full")} />
              {!summit && <span aria-hidden="true" className="spin-slow absolute -inset-4 rounded-full border border-dashed border-leaf/50" />}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" loading="lazy" className={cn("relative w-full object-cover", summit ? "aspect-[4/5] rounded-b-[3rem] rounded-t-full object-[50%_88%] brightness-[1.45] saturate-[1.15]" : "aspect-square rounded-full")} />
            </div>
            <div>
              <em className="font-serif text-[1.5rem] italic text-leaf">{p.kind}</em>
              <h3 className="mt-1 text-[1.625rem] font-semibold leading-tight tracking-tight text-brand sm:text-[2rem]">{p.name}</h3>
              <p className="mt-4 text-[0.9375rem] leading-[1.75] text-muted-foreground">{p.description}</p>
              <ul className="mt-6">
                {p.points.map((point) => (
                  <li key={point} className="flex items-center gap-3 border-t border-brand/12 py-3.5 text-[0.90625rem] font-medium">
                    <span aria-hidden="true" className="size-2.5 rounded-full bg-sun ring-4 ring-sun/30" />{point}
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                {p.link.startsWith("http")
                  ? <a href={p.link} className={rollPill("dark")}><RollLabel>{p.action}</RollLabel></a>
                  : <RollLink href={p.link}>{p.action}</RollLink>}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function Faq({ items = FAQ }: { items?: typeof FAQ }) {
  return (
    <div className="border-t border-brand/15">
      {items.map((f) => (
        <details key={f.q} name="faq" className="group border-b border-brand/15">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-3 text-[1rem] font-semibold text-brand [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-mint text-leaf transition-all duration-300 group-open:rotate-45 group-open:bg-sun group-open:text-brand"><Plus size="1rem" /></span>
          </summary>
          <p className="max-w-2xl pb-5 text-[0.90625rem] leading-[1.75] text-muted-foreground">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Questions beside a heading that stays put while you read. */
export function FaqSection({ title, items }: { title: string; items?: typeof FAQ }) {
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
      <div className="lg:sticky lg:top-28">
        <p className="font-serif text-[1.625rem] italic text-leaf">Questions?</p>
        <h2 className="mt-1 text-[1.75rem] font-medium leading-tight tracking-[-0.025em] sm:text-[2.125rem]">{title}</h2>
        <p className="mt-3 text-[0.90625rem] text-muted-foreground">If yours is not here, our team can answer it.</p>
        <Link href="/#book" className="mt-4 inline-flex min-h-11 items-center gap-2 text-[0.875rem] font-semibold text-brand underline decoration-leaf decoration-2 underline-offset-8">Book an appointment <ArrowUpRight aria-hidden="true" size="1rem" /></Link>
      </div>
      <Faq items={items} />
    </div>
  );
}
