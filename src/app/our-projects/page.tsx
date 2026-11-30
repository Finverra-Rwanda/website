/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { btnTeal, display, PageHero, Pending, wrap } from "@/components/ui-bits";
import { PHOTOS, PRODUCTS } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Our Products" };

// each picture is cut at a different angle, like the pieces of the logo
const CUTS = ["[clip-path:polygon(0_8%,92%_0,100%_90%,6%_100%)]", "[clip-path:polygon(8%_0,100%_7%,94%_100%,0_91%)]"];

export default function Products() {
  return (
    <>
      <PageHero eyebrow="Our products" title={<>Brands, products <span className="text-sun">and technology.</span></>} photo={PHOTOS.skyline}>
        What each one is for, and where to find it.
      </PageHero>
      <div className={`${wrap} py-28`}>
        {PRODUCTS.map((p, i) => (
          <article key={p.name} className="reveal relative mb-28 grid items-center lg:grid-cols-12">
            <img src={p.image} alt="" loading="lazy" className={cn("aspect-[4/3] w-full object-cover lg:row-start-1 lg:col-span-8", CUTS[i % 2], i % 2 ? "lg:col-start-5" : "lg:col-start-1")} />
            <div className={cn("relative z-10 -mt-10 mx-3 bg-sun p-7 sm:p-10 lg:row-start-1 lg:col-span-6 lg:m-0 lg:self-end", i % 2 ? "lg:col-start-1" : "lg:col-start-7", "facet")}>
              <h2 className={cn(display, "text-[clamp(2rem,3.8vw,3.25rem)]")}>{p.name}</h2>
              <p className="mt-4 leading-relaxed">{p.description}</p>
              <p className="mt-4 font-display text-xl font-bold">{p.purpose}</p>
              {p.link && <a href={p.link} className={cn(btnTeal, "mt-7")}>Visit platform <ArrowUpRight aria-hidden="true" className="size-5" /><span className="sr-only">: {p.name}</span></a>}
            </div>
          </article>
        ))}
        <p className="text-center"><Pending>other FINVERRA brands and products, with images and website links</Pending></p>
      </div>
    </>
  );
}
