import type { Metadata } from "next";
import { MatchedProjects } from "@/components/portal/investor-forms";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = { title: "Matched projects" };

export default async function Page() {
  return <MatchedProjects projects={await getProjects()} />;
}
