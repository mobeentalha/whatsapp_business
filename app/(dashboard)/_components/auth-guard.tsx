"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { getDashboardPath, sessionKey, type Role } from "@/app/lib/auth";

type AuthGuardProps = {
  role: Role;
  children: ReactNode;
};

export default function AuthGuard({ role, children }: AuthGuardProps) {
  const router = useRouter();

  useEffect(() => {
    const rawSession = sessionStorage.getItem(sessionKey);

    if (!rawSession) {
      router.replace("/login");
      return;
    }

    try {
      const session = JSON.parse(rawSession) as { role?: Role };

      if (session.role && session.role !== role) {
        router.replace(getDashboardPath(session.role));
        return;
      }

      if (session.role !== role) {
        router.replace("/login");
        return;
      }
    } catch {
      router.replace("/login");
    }
  }, [role, router]);

  return <>{children}</>;
}
