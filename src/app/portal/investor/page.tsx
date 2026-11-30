import type { Metadata } from "next";
import { InvestorHome } from "@/components/portal/investor";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = { title: "Investor dashboard" };

export default async function Page() {
  return <InvestorHome projects={await getProjects()} />;
}
