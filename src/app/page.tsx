/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { BlindsBand } from "@/components/blinds-panel";
import { BookingForm } from "@/components/booking-form";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { PrinciplesTabs } from "@/components/principles-tabs";
import { ProjectRows } from "@/components/project-rows";
import { FaqSection, ProductShowcase } from "@/components/sections";
import { ServicesShowcase } from "@/components/services-showcase";
import { Statement } from "@/components/statement";
import { Accent, Eyebrow, h2, RollLink, SectionHead, textLink, wrap } from "@/components/ui-bits";
import { CONTACT, getProjects, getTestimonials, PHOTOS } from "@/lib/content";
import { cn } from "@/lib/utils";

const section = "py-20 lg:py-24";
const ARCHES = [
  { src: PHOTOS.meeting, caption: "Advice and support", offset: "sm:mt-16", shape: "aspect-[4/5]" },
  { src: PHOTOS.skyline, caption: "Built in Kigali", offset: "", shape: "aspect-[3/5]" },
  { src: PHOTOS.aerial, caption: "Designed for Africa", offset: "sm:mt-28", shape: "aspect-[4/5]" },
];

export default async function Home() {
  const [projects, testimonials] = await Promise.all([getProjects(), getTestimonials()]);
  return (
    <>
      <Hero />

      <section className={cn(section, "wash")}>
        <div className={wrap}>
          <Eyebrow className="mb-7">Who we are</Eyebrow>
          <Statement />
          <RollLink href="/about-us" className="mt-9">About FINVERRA</RollLink>
          <ul className="mt-14 grid gap-6 sm:grid-cols-3">
            {ARCHES.map((a) => (
              <li key={a.caption} className={cn("reveal", a.offset)}>
                <div className={cn("group overflow-hidden rounded-b-3xl rounded-t-full", a.shape)}>
                  <img src={a.src} alt="" loading="lazy" className="size-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                </div>
                <p className="mt-3 text-center font-serif text-[1.3125rem] italic text-brand">{a.caption}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* clipped: the rotating ring around the photo would otherwise widen phone screens */}
      <section className={cn(section, "overflow-hidden")}>
        <div className={wrap}>
          <SectionHead label="Service components" title={<>Two ways we <Accent>support you</Accent></>} />
          <ServicesShowcase />
        </div>
      </section>

      <section className={cn(section, "bg-[linear-gradient(180deg,#fff,#eaf8f2_50%,#fff)]")}>
        <div className={wrap}>
          <SectionHead center label="How it works" title={<>One platform, <Accent>two clear paths</Accent></>}>Choose your side and follow the line from sign-up onwards.</SectionHead>
          <HowItWorks />
        </div>
      </section>

      <section className={section}>
        <div className={wrap}>
          <SectionHead label="Investment project postcards" title={<>Projects <Accent>seeking investment</Accent></>} action={<Link href="/invest-in" className={textLink}>All opportunities</Link>}>
            A short public brief of each project. Funding and detailed information open to verified investors.
          </SectionHead>
          <ProjectRows projects={projects.slice(0, 4)} />
        </div>
      </section>

      <section className={cn(section, "wash overflow-hidden")}>
        <div className={wrap}>
          <SectionHead label="Our brands & products" title={<>What we <Accent>run</Accent></>} action={<Link href="/our-projects" className={textLink}>All products</Link>} />
          <ProductShowcase />
        </div>
      </section>

      <section className={section}>
        <div className={wrap}>
          <SectionHead label="How we work" title={<>What you can <Accent>expect from us</Accent></>} />
          <PrinciplesTabs />
        </div>
      </section>

      {/* testimonials */}
      <section aria-labelledby="voices" className="pb-20">
        <div className={cn(wrap, "text-center")}>
          <span aria-hidden="true" className="text-gradient mx-auto block h-10 font-serif text-[4.75rem] italic leading-none">“</span>
          <h2 id="voices" className="mt-1 text-[1.375rem] font-semibold tracking-tight text-brand">Voices of trust</h2>
          {testimonials.length ? (
            <ul className="mt-8 grid gap-10 md:grid-cols-3">
              {testimonials.slice(0, 3).map((t) => (
                <li key={t.id}>
                  <figure>
                    <blockquote className="font-serif text-[1.375rem] italic leading-snug text-brand">{t.text}</blockquote>
                    <figcaption className="mt-4 text-[0.8125rem]"><strong>{t.name}</strong><span className="block text-muted-foreground">{t.role}</span></figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mx-auto mt-2 max-w-md text-[0.90625rem] text-muted-foreground">Stories from founders and investors will appear here once FINVERRA publishes them.</p>
          )}
        </div>
      </section>

      <section id="faq" className={cn(section, "wash")}>
        <div className={wrap}><FaqSection title="Before you join" /></div>
      </section>

      <div className={cn(wrap, "py-16")}>
        <BlindsBand className="rounded-[2rem] px-6 py-14 text-center">
          <h2 className={cn(h2, "mx-auto max-w-xl")}>Have a project, or capital <em className="font-serif text-[1.14em] font-normal italic text-[#9af0d0]">looking for one?</em></h2>
          <p className="mx-auto mt-4 max-w-md text-[0.9375rem] text-white/90">Create the account that fits you, then follow everything from your dashboard.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <RollLink href="/join#entrepreneur" look="sun">I’m an entrepreneur</RollLink>
            <RollLink href="/join#investor" look="light">I’m an investor</RollLink>
          </div>
        </BlindsBand>
      </div>

      <section id="book" className={cn(section, "wash")}>
        <div className={cn(wrap, "grid items-start gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20")}>
          <div>
            <Eyebrow>Book an appointment</Eyebrow>
            <h2 className={cn(h2, "mt-4")}>Let’s talk <Accent>business</Accent></h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">Schedule a consultation with our team. Requests are reviewed by reception and confirmed by email.</p>
            <a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`} className="mt-6 block text-[1.5rem] font-semibold tracking-tight text-brand hover:text-leaf">{CONTACT.phone}</a>
            <p className="mt-1 text-[0.875rem] text-muted-foreground">{CONTACT.hours}<br />{CONTACT.email} · {CONTACT.city}</p>
            <img src={PHOTOS.founder} alt="" loading="lazy" className="blob mt-9 hidden aspect-square w-64 object-cover lg:block" />
          </div>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
