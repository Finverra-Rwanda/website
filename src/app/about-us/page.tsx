/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { TeamSection } from "@/components/team";
import { Accent, Eyebrow, PageHero, RollLink, SectionHead, wrap } from "@/components/ui-bits";
import { getAbout, getTeam, IMPACT, PHOTOS } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "About Us" };

/** The companies of FINVERRA Holding Group, each shown with its own logo. */
const COMPANIES = [
  { name: "FINVERRA Rwanda Ltd", role: "Investment facilitation", logo: "/logo-finverra-ink.png", here: true },
  { name: "ELEPA Rwanda Ltd", role: "Smart parking technology", logo: "/brands/elepa.png", here: false },
];

export default async function About() {
  const [about, team] = await Promise.all([getAbout(), getTeam()]);
  const background = about.background.length
    ? about.background
    : [
        "FINVERRA Rwanda Ltd is an investment facilitation company. We are reshaping Rwanda’s investment environment by helping innovative, creative and impactful businesses access funding and professional support for their growth.",
        "Our digital platform connects entrepreneurs, investment-ready projects and verified investors, so people can apply, pay securely and collaborate in one place.",
      ];
  return (
    <>
      <PageHero label="About us" title={<>Built in Rwanda. <Accent>Designed for Africa.</Accent></>} image={PHOTOS.aerial} position="50% 60%" actions={<><RollLink href="/about-us#board" look="sun">Meet the team</RollLink><RollLink href="/#book" look="light">Talk to us</RollLink></>}>
        We help good businesses become ready for investment, and help investors find them.
      </PageHero>

      {/* group structure: the holding company on top, its companies underneath */}
      <section id="holding" className="wash scroll-mt-24 py-20">
        <div className={cn(wrap, "text-center")}>
          <Eyebrow className="justify-center">Group structure</Eyebrow>
          <h2 className="mt-4 text-[1.875rem] font-medium tracking-tight sm:text-[2.25rem]">Part of <Accent>FINVERRA Holding Group</Accent></h2>
          <div className="mx-auto mt-12 flex max-w-3xl flex-col items-center">
            <div className="relative flex flex-col items-center rounded-[1.75rem] bg-[linear-gradient(135deg,#023341,#0b6655)] px-10 py-7 text-white shadow-[0_1.5rem_3rem_-1.5rem_rgba(2,51,65,0.7)]">
              <span aria-hidden="true" className="absolute -inset-2.5 -z-10 rounded-[2.125rem] bg-[linear-gradient(135deg,rgba(34,192,138,0.25),rgba(255,236,0,0.25))] blur-[2px]" />
              <span className="grid size-20 place-items-center rounded-full bg-white"><img src="/logo-mark.png" alt="" className="w-11" /></span>
              <p className="mt-4 text-[1.25rem] font-semibold tracking-tight">FINVERRA Holding Group</p>
              <p className="text-[0.9375rem] text-white/80">Holding company</p>
            </div>
            {/* connector: dashes flow down from the holding company into each company */}
            <span aria-hidden="true" className="h-10 w-0.5 bg-leaf/50 sm:hidden" />
            <svg aria-hidden="true" viewBox="0 0 400 80" preserveAspectRatio="none" className="hidden h-20 w-1/2 overflow-visible sm:block">
              <path d="M200 0 V38 Q200 40 198 40 H102 Q100 40 100 42 V80 M200 38 Q200 40 202 40 H298 Q300 40 300 42 V80" fill="none" stroke="#11805f" strokeOpacity=".25" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <path d="M200 0 V38 Q200 40 198 40 H102 Q100 40 100 42 V80 M200 38 Q200 40 202 40 H298 Q300 40 300 42 V80" fill="none" stroke="#ffec00" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 14" vectorEffect="non-scaling-stroke" className="dash-flow" />
              <circle cx="200" cy="40" r="5" fill="#fff" stroke="#11805f" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <ul className="grid w-full gap-6 sm:grid-cols-2">
              {COMPANIES.map((c) => (
                <li key={c.name} className="flex flex-col items-center">
                  <div className={cn("group relative flex w-full max-w-[19rem] flex-col items-center rounded-[1.75rem] bg-white px-8 py-7 shadow-[0_1.25rem_2.5rem_-1.75rem_rgba(2,51,65,0.5)] transition duration-500 hover:-translate-y-1", c.here ? "ring-[0.1875rem] ring-sun" : "ring-1 ring-brand/10")}>
                    {c.here && <span className="absolute -top-3 rounded-full bg-sun px-3 py-0.5 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-brand">You are here</span>}
                    <span className="flex h-16 items-center"><img src={c.logo} alt={`${c.name} logo`} className="max-h-14 w-auto max-w-[11rem] object-contain" /></span>
                    <p className="mt-4 text-[1.125rem] font-semibold tracking-tight text-brand">{c.name}</p>
                    <p className="text-[0.9375rem] text-muted-foreground">{c.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="background" className={cn(wrap, "scroll-mt-24 py-20")}>
        <SectionHead label="Company background" title={<>Who we <Accent>are</Accent></>} />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          {background.map((p) => <p key={p} className="text-[1.125rem] leading-[1.8] text-[#1f3a43]">{p}</p>)}
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-y-8 lg:grid-cols-4">
          {IMPACT.map((s) => (
            <div key={s.label} className="flex flex-col-reverse border-l-[0.1875rem] border-leaf pl-5">
              <dt className="text-[0.90625rem] text-muted-foreground">{s.label}</dt>
              <dd className="text-[2.375rem] font-semibold tracking-tight text-brand">{s.value}+</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="vision-mission" className={cn(wrap, "scroll-mt-24 pb-20")}>
        <div className="grid gap-5 md:grid-cols-2">
          {([["vision", about.vision, "Where we are going"], ["mission", about.mission, "What we do every day"]] as const).map(([label, value, line], i) => (
            <article key={label} className={cn("reveal group relative isolate min-h-[17rem] overflow-hidden rounded-[2rem] p-8 sm:p-10", i ? "bg-[linear-gradient(140deg,#fffbd1,#fff3a0_50%,#e3f6dc)] text-brand" : "on-dark bg-[linear-gradient(140deg,#023341,#05505a_55%,#0b6655)] text-white")}>
              <span aria-hidden="true" className={cn("absolute -right-6 -top-14 -z-10 font-serif text-[12rem] italic leading-none transition-transform duration-1000 group-hover:-translate-y-2", i ? "text-brand/8" : "text-white/8")}>{i ? "M" : "V"}</span>
              <span aria-hidden="true" className={cn("absolute -bottom-24 -left-16 -z-10 size-72 rounded-full", i ? "bg-[radial-gradient(circle,rgba(255,236,0,0.5),transparent_65%)]" : "bg-[radial-gradient(circle,rgba(34,192,138,0.4),transparent_65%)]")} />
              <p className={cn("text-[0.8125rem] font-semibold", i ? "text-leaf" : "text-[#9af0d0]")}>{line}</p>
              <h2 className="mt-2 text-[2rem] font-medium tracking-tight">Our <Accent>{label}</Accent></h2>
              <div className={cn("mt-5 max-w-md text-[1.0625rem] leading-[1.7]", i ? "text-[#1f3a43]" : "text-white/85")}>{value || <span className="italic opacity-75">The {label} statement will be provided by FINVERRA.</span>}</div>
            </article>
          ))}
        </div>
      </section>

      <div className="bg-[linear-gradient(180deg,#fff,#e9f7f1)] pt-6 [--background:transparent]">
        <TeamSection id="board" title="Board of Directors" description="Strategic leadership and governance for sustainable growth." people={team.filter((p) => p.category === "board of directors")} placeholder="Director" count={4} />
      </div>
      <TeamSection id="executive" title="Executive Management" description="Operational leadership and day-to-day management." people={team.filter((p) => p.category === "executive management team")} placeholder="Executive" count={5} />
    </>
  );
}
