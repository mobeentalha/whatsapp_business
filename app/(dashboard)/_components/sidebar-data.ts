import type { Role } from "@/app/lib/auth";

export type SidebarItem = {
  label: string;
  href: string;
  description: string;
};

export const sidebarData: Record<Role, SidebarItem[]> = {
  admin: [
    {
      label: "Admin Overview",
      href: "/admin",
      description: "High-level performance and approvals.",
    },
    {
      label: "Team Management",
      href: "/admin/team",
      description: "Monitor users and internal activity.",
    },
    {
      label: "Reports",
      href: "/admin/reports",
      description: "Track delivery, response, and workload trends.",
    },
  ],
  employee: [
    {
      label: "Employee Overview",
      href: "/employee",
      description: "Daily tasks, schedule, and inbox.",
    },
    {
      label: "My Tasks",
      href: "/employee/tasks",
      description: "Keep up with assigned work and deadlines.",
    },
    {
      label: "Attendance",
      href: "/employee/attendance",
      description: "View check-in status and shifts.",
    },
  ],
};
