import { redirect } from "next/navigation";
import { demoAccounts, getDemoRole } from "@/lib/auth";

export default async function Home() {
  const role = await getDemoRole();
  redirect(role ? demoAccounts[role].home : "/login");
}
