"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Role } from "@/app/lib/auth";
import type { ReactNode } from "react";

type NavItem = {
  label: string;
  href: string;
  description: string;
};

type DashboardShellProps = {
  role: Role;
  title: string;
  subtitle: string;
  navItems: NavItem[];
  children: ReactNode;
};

export default function DashboardShell({
  role,
  title,
  subtitle,
  navItems,
  children,
}: DashboardShellProps) {
  const router = useRouter();
  const accent =
    role === "admin"
      ? "from-cyan-400 to-sky-500"
      : "from-emerald-400 to-lime-400";

  function handleLogout() {
    sessionStorage.removeItem("whatsapp-business-session");
    router.replace("/login");
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.18),transparent_35%),linear-gradient(180deg,#020617,#0f172a_55%,#111827)] text-white">
      <div className="grid min-h-screen lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="border-b border-white/10 bg-slate-950/70 px-5 py-6 backdrop-blur-xl lg:border-b-0 lg:border-r">
          <div
            className={`rounded-[1.75rem] bg-gradient-to-br ${accent} p-[1px] shadow-2xl`}
          >
            <div className="rounded-[1.7rem] bg-slate-950/95 p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                {role} workspace
              </p>
              <h1 className="mt-3 text-2xl font-semibold">{title}</h1>
            </div>
          </div>

          <nav className="mt-6 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group block rounded-2xl border border-white/5 bg-white/5 px-4 py-3 transition hover:border-white/15 hover:bg-white/10"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-medium">{item.label}</span>
                </div>
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-6 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Logout
          </button>
        </aside>

        <main className="px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
          <header className="mb-6 rounded-4xl border border-white/10 bg-white/5 px-5 py-4 shadow-2xl backdrop-blur-xl sm:px-6">
            <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold">{title}</h2>
                <p className="mt-1 text-sm text-slate-300">{subtitle}</p>
              </div>
            </div>
          </header>

          {children}
        </main>
      </div>
    </div>
  );
}
