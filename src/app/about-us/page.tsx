import type { Metadata } from "next";
import { TeamSection } from "@/components/team";
import { display, Heading, PageHero, Pending, wrap } from "@/components/ui-bits";
import { getAbout, getTeam, PHOTOS } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "About Us" };

export default async function About() {
  const [about, team] = await Promise.all([getAbout(), getTeam()]);
  const background = about.background.length
    ? about.background
    : ["We are reshaping Rwanda’s investment environment by helping innovative, creative and impactful businesses access funding and professional support for their growth."];
  return (
    <>
      <PageHero eyebrow="About us" title={<>Built in Rwanda. <span className="text-sun">Designed for Africa.</span></>} photo={PHOTOS.aerial}>
        FINVERRA Rwanda Ltd is an investment facilitation company.
      </PageHero>

      <section id="background" className={`${wrap} py-28`}>
        <Heading eyebrow="Company background" title="Who we are" />
        {background.map((p) => <p key={p} className="reveal mt-8 max-w-5xl font-display text-[clamp(1.6rem,3.6vw,3rem)] font-medium leading-[1.25]">{p}</p>)}
        {!about.background.length && <p className="mt-8"><Pending>the full company history</Pending></p>}
      </section>

      <section id="holding" className="paper py-24">
        <div className={wrap}>
          <Heading eyebrow="Our family" title="FINVERRA Holding Group" center />
          {/* family tree: group above, this company below */}
          <div className="mt-12 flex flex-col items-center text-center">
            <p className="facet bg-teal-900 px-10 py-5 font-display text-2xl font-bold text-white">FINVERRA Holding Group</p>
            <span aria-hidden="true" className="h-20 w-0.5 bg-teal-900" />
            <span aria-hidden="true" className="tri -mt-1 mb-2 size-4 rotate-180 bg-teal-900" />
            <p className="facet bg-sun px-10 py-5 font-display text-2xl font-bold">FINVERRA Rwanda Ltd</p>
            <p className="mt-8"><Pending>how FINVERRA Rwanda Ltd relates to the Holding Group</Pending></p>
          </div>
        </div>
      </section>

      <section id="vision-mission" className="grid md:grid-cols-2">
        {([["Vision", about.vision, PHOTOS.dusk, true], ["Mission", about.mission, "", false]] as const).map(([label, value, photo, dark]) => (
          <article key={label} className={cn("relative isolate flex min-h-[30rem] flex-col justify-between gap-10 overflow-hidden p-8 sm:p-16", dark ? "on-dark bg-teal-900 text-white" : "bg-sun text-teal-900")}>
            {photo && <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-center opacity-40" style={{ backgroundImage: `url("${photo}")` }} />}
            <h2 className={cn(display, "text-[clamp(4rem,9vw,8.5rem)]")}><span className="sr-only">Our </span>{label}</h2>
            <div className="max-w-md font-display text-2xl font-medium leading-snug">{value || <Pending>our {label.toLowerCase()} statement</Pending>}</div>
          </article>
        ))}
      </section>

      <div className="bg-mist [--background:var(--mist)]">
        <TeamSection id="board" title="Board of Directors" description="Strategic leadership and governance for sustainable growth." people={team.filter((p) => p.category === "board of directors")} placeholder="Director" count={4} />
      </div>
      <TeamSection id="executive" title="Executive Management" description="Operational leadership and day-to-day management." people={team.filter((p) => p.category === "executive management team")} placeholder="Executive" count={5} />
    </>
  );
}
