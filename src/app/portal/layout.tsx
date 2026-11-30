import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PLATFORM_URL, PORTAL_PREVIEW } from "@/lib/content";

// preview screens must not appear in search results
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  if (!PORTAL_PREVIEW) redirect(`${PLATFORM_URL}/dashboard`);
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <p role="note" className="flex min-h-10 flex-wrap items-center justify-center gap-x-2 bg-[#fff8a6] px-4 py-2 text-center text-[0.78125rem] text-brand">
        <strong className="font-semibold">Design preview.</strong>
        <span>Accounts aren’t connected yet and nothing is saved. Don’t enter real passwords or ID numbers.</span>
        <a href={`${PLATFORM_URL}/dashboard`} className="font-semibold underline underline-offset-4">Open the current platform</a>
      </p>
      {children}
    </div>
  );
}
