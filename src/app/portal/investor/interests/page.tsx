import type { Metadata } from "next";
import { InterestsForm } from "@/components/portal/investor-forms";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = { title: "My interests" };

export default async function Page() {
  return <InterestsForm projects={await getProjects()} />;
}
