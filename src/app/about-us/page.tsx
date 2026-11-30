import type { Metadata } from "next";
import { PrinciplesTabs } from "@/components/principles-tabs";
import { TeamSection } from "@/components/team";
import { Accent, PageHero, Pending, RollLink, SectionHead, wrap } from "@/components/ui-bits";
import { getAbout, getTeam, IMPACT, PHOTOS } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "About Us" };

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
      <PageHero label="About us" title={<>Built in Rwanda. <Accent>Designed for Africa.</Accent></>} image={PHOTOS.aerial} actions={<><RollLink href="/about-us#board">Meet the team</RollLink><RollLink href="/#book" look="light">Talk to us</RollLink></>}>
        We help good businesses become ready for investment, and help investors find them.
      </PageHero>

      <section id="background" className={cn(wrap, "py-20")}>
        <SectionHead label="Company background" title={<>Who we <Accent>are</Accent></>} />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          {background.map((p) => <p key={p} className="text-[1.0625rem] leading-[1.8] text-[#1f3a43]">{p}</p>)}
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-y-8 lg:grid-cols-4">
          {IMPACT.map((s) => (
            <div key={s.label} className="flex flex-col-reverse border-l-[0.1875rem] border-leaf pl-5">
              <dt className="text-[0.8125rem] text-muted-foreground">{s.label}</dt>
              <dd className="text-[2.125rem] font-semibold tracking-tight text-brand">{s.value}+</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="holding" className="wash py-20">
        <div className={cn(wrap, "text-center")}>
          <h2 className="text-[1.5rem] font-medium tracking-tight">Part of the <Accent>FINVERRA Holding Group</Accent></h2>
          <div className="mt-10 flex flex-col items-center justify-center md:flex-row">
            <p className="grid size-44 place-items-center rounded-full bg-[linear-gradient(135deg,#023341,#0b6655)] p-6 text-[0.9375rem] font-semibold text-white shadow-xl">FINVERRA Holding Group</p>
            <span aria-hidden="true" className="h-14 w-0.5 border-l-2 border-dashed border-leaf md:h-0.5 md:w-32 md:border-l-0 md:border-t-2" />
            <p className="grid size-44 place-items-center rounded-full bg-white p-6 text-[0.9375rem] font-semibold text-brand shadow-xl ring-8 ring-leaf/15">FINVERRA Rwanda Ltd</p>
          </div>
          <p className="mt-8"><Pending>Details of the relationship are being finalised.</Pending></p>
        </div>
      </section>

      <section id="vision-mission" className={cn(wrap, "grid gap-12 py-20 md:grid-cols-2 md:gap-0 md:divide-x md:divide-brand/15")}>
        {([["vision", about.vision], ["mission", about.mission]] as const).map(([label, value], i) => (
          <article key={label} className={i ? "md:pl-14" : "md:pr-14"}>
            <h2 className="text-[1.625rem] font-medium tracking-tight">Our <Accent>{label}</Accent></h2>
            <div className="mt-4 text-[1.1875rem] leading-[1.7] text-[#1f3a43]">{value || <Pending>The {label} statement will be provided by FINVERRA.</Pending>}</div>
          </article>
        ))}
      </section>

      <section id="how-we-work" className="wash py-20">
        <div className={wrap}>
          <SectionHead label="How we work" title={<>Partnership, innovation <Accent>and leadership</Accent></>} />
          <PrinciplesTabs />
        </div>
      </section>

      <div className="bg-[linear-gradient(180deg,#fff,#e9f7f1)] pt-6 [--background:transparent]">
        <TeamSection id="board" title="Board of Directors" description="Strategic leadership and governance for sustainable growth." people={team.filter((p) => p.category === "board of directors")} placeholder="Director" count={4} />
      </div>
      <TeamSection id="executive" title="Executive Management" description="Operational leadership and day-to-day management." people={team.filter((p) => p.category === "executive management team")} placeholder="Executive" count={5} />
    </>
  );
}
