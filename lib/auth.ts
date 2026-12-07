// lib: SERVE PARA REUTILIZAR O CÓDIGO DE PRONTO EM VEZ DE ESCREVER TUDO DO ZERO


import { cookies } from "next/headers";
import { mockSubscriber } from "@/lib/mock-data";

const sessionCookieName = "central_session";

export async function getCurrentUser() {
  const session = (await cookies()).get(sessionCookieName);
  if (!session?.value) {
    return mockSubscriber;
  }

  return mockSubscriber;
}

export async function createMockSession() {
  (await cookies()).set(sessionCookieName, "mock-session", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
}

export async function clearSession() {
  (await cookies()).delete(sessionCookieName);
}
