import type { Metadata } from "next";
import { ProductShowcase } from "@/components/sections";
import { Accent, PageHero, Pending, RollLink, wrap } from "@/components/ui-bits";
import { PHOTOS } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Our Products" };

export default function Products() {
  return (
    <>
      <PageHero label="Our products" title={<>Brands, products <Accent>and technology.</Accent></>} image={PHOTOS.review} actions={<><RollLink href="/our-projects#platform" look="sun">The platform</RollLink><RollLink href="/our-projects#summit" look="light">CEO’s Summit</RollLink></>}>
        A digital investment platform and an annual forum for business leaders.
      </PageHero>
      <section className={cn(wrap, "overflow-hidden py-24")}>
        <ProductShowcase />
        <p className="mt-14 text-center"><Pending>More FINVERRA brands and products will be added here.</Pending></p>
      </section>
    </>
  );
}
