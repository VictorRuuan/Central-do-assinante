import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { demoAccounts, getDemoRole, type DemoRole } from "@/lib/auth";
import { AppShell } from "./app-shell";

export async function DemoShell({
  children,
  role: expectedRole = "cliente",
}: {
  children: ReactNode;
  role?: DemoRole;
}) {
  const role = await getDemoRole();
  if (!role) redirect("/login");
  if (role !== expectedRole) redirect(demoAccounts[role].home);

  return <AppShell role={role}>{children}</AppShell>;
}
