import type { Metadata } from "next";
import { Check } from "lucide-react";
import { ProductShowcase } from "@/components/sections";
import { Accent, PageHero, Pending, RollLink, SectionHead, wrap } from "@/components/ui-bits";
import { ACCOUNTS, PHOTOS } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Our Products" };

export default function Products() {
  return (
    <>
      <PageHero label="Our products" title={<>Brands, products <Accent>and technology.</Accent></>} image={PHOTOS.review} actions={<><RollLink href="/our-projects#platform">The platform</RollLink><RollLink href="/our-projects#summit" look="light">CEO’s Summit</RollLink></>}>
        A digital investment platform and an annual forum for business leaders.
      </PageHero>
      <section className={cn(wrap, "overflow-hidden py-24")}>
        <ProductShowcase />
        <p className="mt-14 text-center"><Pending>More FINVERRA brands and products will be added here.</Pending></p>
      </section>
      <section className="wash py-20">
        <div className={wrap}>
          <SectionHead label="Inside the platform" title={<>Built around what <Accent>each side needs</Accent></>} />
          <div className="grid gap-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-brand/15">
            {ACCOUNTS.map((a, i) => (
              <article key={a.id} className={i ? "md:pl-14" : "md:pr-14"}>
                <h3 className="text-[1.375rem] font-semibold tracking-tight text-brand">{a.title} workspace</h3>
                <p className="mt-1.5 text-[0.90625rem] text-muted-foreground">{a.summary}</p>
                <ul className="mt-6">
                  {a.tools.map((t) => <li key={t} className="flex gap-3 border-t border-brand/12 py-3.5 text-[0.90625rem]"><Check aria-hidden="true" size="1.125rem" className="mt-0.5 shrink-0 text-leaf" />{t}</li>)}
                </ul>
                <div className="mt-5"><RollLink href={`/join#${a.id}`}>{`Join as ${a.title.toLowerCase()}`}</RollLink></div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
