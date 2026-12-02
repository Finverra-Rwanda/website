/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { BlindsBand } from "@/components/blinds-panel";
import { BookingForm } from "@/components/booking-form";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { ProjectRows } from "@/components/project-rows";
import { BrandStrip, FaqSection } from "@/components/sections";
import { ServicesShowcase } from "@/components/services-showcase";
import { Statement } from "@/components/statement";
import { Accent, Eyebrow, h2, RollLink, SectionHead, textLink, wrap } from "@/components/ui-bits";
import { CONTACT, getProjects, PHOTOS } from "@/lib/content";
import { cn } from "@/lib/utils";

const section = "py-20 lg:py-24";
const PICTURES = [
  { src: PHOTOS.meeting, caption: "Advice and support", text: "Guidance from first idea to investment-ready.", cell: "lg:col-span-7 lg:row-span-2 aspect-[4/3] lg:aspect-auto" },
  { src: PHOTOS.skyline, caption: "Built in Kigali", text: "A Rwandan team, close to the businesses we serve.", cell: "lg:col-span-5 aspect-[16/10] lg:aspect-auto" },
  { src: PHOTOS.aerial, caption: "Designed for Africa", text: "Made for how business grows across the region.", cell: "lg:col-span-5 aspect-[16/10] lg:aspect-auto" },
];

export default async function Home() {
  const projects = await getProjects();
  return (
    <>
      <Hero />

      <section className={cn(section, "wash")}>
        <div className={wrap}>
          <Eyebrow className="mb-7">Who we are</Eyebrow>
          <Statement />
          <RollLink href="/about-us" className="mt-9">About FINVERRA</RollLink>
          {/* a bento of photographs: one large, two stacked, each with a glass caption that opens on hover */}
          <ul className="mt-14 grid gap-4 lg:h-[34rem] lg:grid-cols-12 lg:grid-rows-2">
            {PICTURES.map((a, i) => (
              <li key={a.caption} className={cn("reveal", a.cell)}>
                <figure className="group relative size-full overflow-hidden rounded-[1.75rem] bg-brand shadow-[0_1.5rem_3rem_-2rem_rgba(2,51,65,0.7)]">
                  <img src={a.src} alt="" loading="lazy" className="size-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
                  <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(2,34,43,0.75))]" />
                  <span aria-hidden="true" className="absolute right-5 top-5 font-serif text-[1.375rem] italic text-white/80">0{i + 1}</span>
                  <figcaption className="absolute inset-x-4 bottom-4 rounded-[1.25rem] bg-white/12 p-4 text-white ring-1 ring-white/20 backdrop-blur-md transition-colors duration-500 group-hover:bg-white/20 sm:inset-x-5 sm:bottom-5">
                    <span className="flex items-center gap-2.5 text-[1rem] font-semibold tracking-tight"><span aria-hidden="true" className="size-2 rounded-full bg-sun" />{a.caption}</span>
                    <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 group-hover:grid-rows-[1fr]">
                      <span className="overflow-hidden text-[0.8125rem] leading-relaxed text-white/80"><span className="block pt-1.5">{a.text}</span></span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* clipped: the rotating ring around the photo would otherwise widen phone screens */}
      <section className={cn(section, "sunwash overflow-hidden")}>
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
          <SectionHead label="Our brands & products" title={<>What we <Accent>run</Accent></>} action={<Link href="/our-projects" className={textLink}>All products</Link>}>
            Select a brand to read more about it.
          </SectionHead>
          <BrandStrip />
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

      <section id="book" className={cn(section, "sunwash")}>
        <div className={cn(wrap, "grid items-start gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20")}>
          <div>
            <Eyebrow>Book an appointment</Eyebrow>
            <h2 className={cn(h2, "mt-4")}>Let’s talk <Accent>business</Accent></h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">Schedule a consultation with our team. Requests are reviewed by reception and confirmed by email.</p>
            <a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`} className="mt-6 block text-[1.5rem] font-semibold tracking-tight text-brand hover:text-leaf">{CONTACT.phone}</a>
            <p className="mt-1 text-[0.875rem] text-muted-foreground">{CONTACT.hours} · {CONTACT.city}</p>
            <ul className="mt-2 space-y-1 text-[0.875rem]">
              {CONTACT.emails.map((e) => <li key={e}><a href={`mailto:${e}`} className="font-medium text-brand hover:text-leaf">{e}</a></li>)}
            </ul>
            <img src={PHOTOS.founder} alt="" loading="lazy" className="blob mt-9 hidden aspect-square w-64 object-cover lg:block" />
          </div>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
