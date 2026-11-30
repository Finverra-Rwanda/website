import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LoginForm } from "@/components/portal/auth";
import { isRole, ROLES } from "@/lib/portal";

export const metadata: Metadata = { title: "Sign in" };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(ROLES).map((role) => ({ role }));

export default async function Page({ params }: { params: Promise<{ role: string }> }) {
  const { role } = await params;
  if (!isRole(role)) notFound();
  return <LoginForm role={role} />;
}
