import { DashboardNav } from "@/components/portal/dashboard-nav";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DashboardNav which="entrepreneur" />
      <div className="flex-1 pb-20">{children}</div>
    </>
  );
}
