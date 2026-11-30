import { DashboardNav } from "@/components/portal/dashboard-nav";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DashboardNav which="staff" />
      <div className="flex-1 pb-20">{children}</div>
    </>
  );
}
