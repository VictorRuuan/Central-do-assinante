// lib: SERVE PARA REUTILIZAR O CÓDIGO DE PRONTO EM VEZ DE ESCREVER TUDO DO ZERO


import { cookies } from "next/headers";
import { mockSubscriber } from "@/lib/mock-data";

const sessionCookieName = "central_session";

export const demoAccounts = {
  cliente: { password: "cliente123", home: "/dashboard" },
  admin: { password: "admin123", home: "/admin" },
} as const;

export type DemoRole = keyof typeof demoAccounts;

export async function getDemoRole(): Promise<DemoRole | null> {
  const role = (await cookies()).get(sessionCookieName)?.value;
  return role === "cliente" || role === "admin" ? role : null;
}

export async function getCurrentUser() {
  return (await getDemoRole()) === "cliente" ? mockSubscriber : null;
}

export async function createMockSession(username: string, password: string) {
  const role = username.trim().toLowerCase();
  if ((role !== "cliente" && role !== "admin") || demoAccounts[role].password !== password) {
    return null;
  }

  (await cookies()).set(sessionCookieName, role, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  return role;
}

export async function clearSession() {
  (await cookies()).delete(sessionCookieName);
}
