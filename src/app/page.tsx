import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { ShardStage } from "@/components/hero/shard-stage";
import { Manifesto } from "@/components/manifesto";
import { PostcardDesk } from "@/components/postcards";
import { ProductIndex } from "@/components/product-index";
import { ServicesStory } from "@/components/services-story";
import { btnSun, display, Heading, Pending, textLink, wrap } from "@/components/ui-bits";
import { CONTACT, getProjects, getTestimonials } from "@/lib/content";
import { cn } from "@/lib/utils";

export default async function Home() {
  const [projects, testimonials] = await Promise.all([getProjects(), getTestimonials()]);
  return (
    <>
      {/* motto + impact: the logo's Africa in 3D with the figures tied to its pieces */}
      <section className="on-dark relative overflow-hidden bg-teal-900 text-white lg:h-[max(46rem,100svh)]">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
        <div className="relative mx-auto flex h-full max-w-[90rem] flex-col px-5 pb-12 pt-28 sm:px-10 lg:block lg:pb-0 lg:pt-0">
          <div className="relative z-10 lg:absolute lg:left-10 lg:top-1/2 lg:w-[38%] lg:-translate-y-[46%]">
            <h1 className={cn(display, "text-[clamp(3.75rem,9.4vw,9rem)] leading-[0.9]")}>
              <span className="rise block">Finance</span>
              <span className="rise block [animation-delay:.12s]">with</span>
              <span className="rise block text-sun [animation-delay:.24s]">Trust.</span>
            </h1>
            <p className="rise mt-7 max-w-md text-lg leading-relaxed text-white/75 [animation-delay:.4s]">
              Rwanda’s digital investment platform, connecting entrepreneurs, investment-ready projects and verified investors.
            </p>
            <div className="rise mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 [animation-delay:.52s]">
              <Link href="/join#entrepreneur" className={btnSun}>I need funding <ArrowUpRight aria-hidden="true" className="size-5" /></Link>
              <Link href="/join#investor" className={textLink}>I want to invest</Link>
            </div>
          </div>
          <ShardStage stats className="mt-6 lg:absolute lg:bottom-6 lg:right-6 lg:top-24 lg:mt-0 lg:w-[60%]" />
        </div>
      </section>

      <Manifesto />
      <ServicesStory />

      <section className={`${wrap} py-28`}>
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="Our brands & products" title="What we build" />
          <Link href="/our-projects" className={textLink}>All products</Link>
        </div>
        <ProductIndex />
      </section>

      <section className="paper overflow-hidden py-28">
        <div className={wrap}>
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <Heading eyebrow="Investment project postcards" title="Postcards from the next big thing">Pick one up, move it around, turn it over. Each is a project looking for investment.</Heading>
            <Link href="/invest-in" className={textLink}>All opportunities</Link>
          </div>
          <PostcardDesk projects={projects} />
        </div>
      </section>

      <section className={`${wrap} py-28 text-center`}>
        <span aria-hidden="true" className="block font-display text-[10rem] font-extrabold leading-[0.6] text-sun [text-shadow:4px_4px_0_var(--teal-900)]">“</span>
        <h2 className={cn(display, "text-[clamp(2.5rem,6vw,4.5rem)]")}>Voices of trust</h2>
        {testimonials.length ? (
          <ul className="mt-14 space-y-16">
            {testimonials.slice(0, 3).map((t) => (
              <li key={t.id} className="reveal">
                <figure>
                  <blockquote className="mx-auto max-w-4xl font-display text-2xl font-medium leading-snug sm:text-4xl">{t.text}</blockquote>
                  <figcaption className="mt-5"><strong>{t.name}</strong> <span className="text-muted-foreground">{t.role}</span></figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8"><Pending>client testimonials, once FINVERRA publishes them</Pending></p>
        )}
      </section>

      <section id="book" className="on-dark facet-top bg-teal-900 pb-28 pt-32 text-white">
        <div className={wrap}>
          <Heading eyebrow="Book an appointment" title="Let’s talk business" />
          <p className="mt-4 text-white/70">{CONTACT.hours} · or call <a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`} className="font-bold text-sun">{CONTACT.phone}</a></p>
          <div className="mt-12"><BookingForm /></div>
        </div>
      </section>
    </>
  );
}
