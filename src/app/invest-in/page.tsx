import type { Metadata } from "next";
import { AccessRings } from "@/components/access-rings";
import { ProjectRows } from "@/components/project-rows";
import { FaqSection } from "@/components/sections";
import { Accent, PageHero, RollLink, SectionHead, wrap } from "@/components/ui-bits";
import { StepLine } from "@/components/step-line";
import { ACCOUNTS, FAQ, getProjects, PHOTOS } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Investment Opportunities" };

export default async function InvestIn() {
  const projects = await getProjects();
  return (
    <>
      <PageHero label="Investment opportunities" title={<>Invest in projects <Accent>built for real impact.</Accent></>} image={PHOTOS.founder} actions={<><RollLink href="/join#investor" look="sun">Become an investor</RollLink><RollLink href="/invest-in#access" look="light">Compare access</RollLink></>}>
        Every project is reviewed by FINVERRA before it is presented here. Browse the public briefs, then verify your profile to see more.
      </PageHero>

      <section id="projects" className={cn(wrap, "scroll-mt-24 py-20")}>
        <SectionHead label="Project catalog" title={<>Projects <Accent>ready for investment</Accent></>} />
        <ProjectRows projects={projects} filter />
      </section>

      <section id="access" className="wash py-20">
        <div className={wrap}>
          <SectionHead label="Investor access" title={<>The closer you come, <Accent>the more you see</Accent></>}>Choose a circle. Access plans and pricing will be confirmed at launch.</SectionHead>
          <AccessRings />
        </div>
      </section>

      <section id="getting-started" className={cn(wrap, "scroll-mt-24 py-20")}>
        <SectionHead center label="Getting started" title={<>Five steps to <Accent>full access</Accent></>} />
        <StepLine items={ACCOUNTS[1].steps} />
      </section>

      <section className="wash py-20">
        <div className={wrap}><FaqSection title="Investor questions" items={FAQ.filter((f) => /investor|register|pay|talk/i.test(f.q + f.a))} /></div>
      </section>
    </>
  );
}
