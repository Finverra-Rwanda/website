// Investor screens with nothing to type into. Features follow section 2.2 of the requirements document.
import Link from "next/link";
import type { Project } from "@/lib/content";
import { DASHBOARDS } from "@/lib/portal";
import { cn } from "@/lib/utils";
import { AccessRings } from "../access-rings";
import { ProjectRows } from "../project-rows";
import { Accent, Eyebrow, h2, RollLink, textLink, wrap } from "../ui-bits";
import { Greeting } from "./greeting";
import { HomeBand, JourneyLine, NotificationList, PageTitle, type Step } from "./views";

const PATH: Step[] = [
  { title: "Account", note: "Created and verified" },
  { title: "Profile", note: "You are here" },
  { title: "Interests", note: "What you follow" },
  { title: "Source of funds", note: "A few documents" },
  { title: "Free trial", note: "3 to 6 days" },
  { title: "Payment", note: "Through XENTI-PAY" },
  { title: "Full access", note: "Detailed information" },
];

export function InvestorHome({ projects }: { projects: Project[] }) {
  return (
    <>
      <HomeBand
        greeting={<Greeting name={DASHBOARDS.investor.user.first} />}
        title={<>Invest with trust, <Accent>one clear step at a time.</Accent></>}
        actions={<><RollLink href="/portal/investor/profile">Complete verification</RollLink><Link href="/portal/investor/interests" className={textLink}>Set my interests</Link></>}
      >
        <JourneyLine label="Your path" steps={PATH} here={1} />
      </HomeBand>

      <section className={cn(wrap, "pt-14")}>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Opportunities</Eyebrow>
            <h2 className={cn(h2, "mt-4 text-brand")}>Projects <Accent>on FINVERRA</Accent></h2>
          </div>
          <Link href="/portal/investor/projects" className={textLink}>See my matches</Link>
        </div>
        <ProjectRows projects={projects.slice(0, 3)} href="/portal/investor/access" locked="Funding and details: unlock with access" />
      </section>
    </>
  );
}

/** 3 days are certain, up to 6 are possible: solid then dashed. */
function TrialDays() {
  return (
    <ol aria-label="Free trial: not started, 3 to 6 days" className="flex flex-wrap gap-3">
      {[1, 2, 3, 4, 5, 6].map((day) => (
        <li key={day} className={cn("grid size-14 place-items-center rounded-full border-2 text-[0.8125rem] font-semibold text-brand/60", day <= 3 ? "border-leaf/45 bg-mint/60" : "border-dashed border-leaf/40")}>
          <span><span className="sr-only">Day </span>{day}</span>
        </li>
      ))}
    </ol>
  );
}

export function InvestorAccess() {
  return (
    <>
      <PageTitle eyebrow="Investor access" title={<>The closer you come, <Accent>the more you see</Accent></>}>Choose a circle to compare. Public information, the free trial and paid access each show a different amount.</PageTitle>
      <div className={wrap}><AccessRings action={{ href: "/portal/investor/payments", label: "Go to payments" }} /></div>
      <section className={cn(wrap, "mt-16")}>
        <div className="flex flex-wrap items-center justify-between gap-8 border-t border-brand/12 pt-10">
          <div className="max-w-md">
            <p className="text-[0.8125rem] font-semibold text-muted-foreground">Your free trial</p>
            <p className="mt-1 font-serif text-[2.5rem] italic leading-none text-brand">Not started</p>
            <p className="mt-3 text-[0.875rem] leading-relaxed text-muted-foreground">After verification you see selected project information free for 3 to 6 days. Detailed information then needs payment.</p>
          </div>
          <TrialDays />
        </div>
      </section>
    </>
  );
}

const ALERTS = ["A new project is published", "Your profile verification result", "Payment successful", "Payment failed", "Your access is activated"];
export const InvestorNotifications = () => <NotificationList eyebrow="Investor workspace" items={ALERTS} />;
