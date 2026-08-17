import AuthGuard from "../_components/auth-guard";
import DashboardShell from "../_components/dashboard-shell";
import { sidebarData } from "../_components/sidebar-data";
import type { ReactNode } from "react";

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AuthGuard role="admin">
      <DashboardShell
        role="admin"
        title="Admin Dashboard"
        subtitle="Manage the full workspace from a single control panel."
        navItems={sidebarData.admin}
      >
        {children}
      </DashboardShell>
    </AuthGuard>
  );
}
