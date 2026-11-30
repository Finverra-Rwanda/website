import type { Metadata } from "next";
import { AccessVeil } from "@/components/access-veil";
import { Postcards } from "@/components/postcards";
import { Heading, PageHero, wrap } from "@/components/ui-bits";
import { getProjects, PHOTOS } from "@/lib/content";

export const metadata: Metadata = { title: "Investment Opportunities" };

export default async function InvestIn() {
  const projects = await getProjects();
  return (
    <>
      <PageHero eyebrow="Investment opportunities" title={<>Reviewed. Ready. <span className="text-sun">Waiting for you.</span></>} photo={PHOTOS.sunrise}>
        Every project is reviewed by FINVERRA before it is presented here.
      </PageHero>
      <section className="paper overflow-hidden py-24">
        <div className={wrap}>
          <h2 className="sr-only">Project catalogue</h2>
          <Postcards projects={projects} />
        </div>
      </section>
      <section className="on-dark bg-teal-900 py-28 text-white">
        <div className={wrap}>
          <Heading eyebrow="Investor access" title="Bring it into focus" className="mb-14">How much you can see depends on your account. Slide to compare. Access plans and pricing will be confirmed at launch.</Heading>
          <AccessVeil />
        </div>
      </section>
    </>
  );
}
