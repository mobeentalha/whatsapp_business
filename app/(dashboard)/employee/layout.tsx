import AuthGuard from "../_components/auth-guard";
import DashboardShell from "../_components/dashboard-shell";
import { sidebarData } from "../_components/sidebar-data";
import type { ReactNode } from "react";

export default function EmployeeLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard role="employee">
      <DashboardShell
        role="employee"
        title="Employee Dashboard"
        subtitle=""
        navItems={sidebarData.employee}
      >
        {children}
      </DashboardShell>
    </AuthGuard>
  );
}
