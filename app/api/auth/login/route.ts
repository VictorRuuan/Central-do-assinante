import { NextResponse } from "next/server";
import { createMockSession, demoAccounts } from "@/lib/auth";

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const username = form?.get("username");
  const password = form?.get("password");
  const role = typeof username === "string" && typeof password === "string"
    ? await createMockSession(username, password)
    : null;
  const destination = role ? demoAccounts[role].home : "/login?erro=credenciais";

  return new NextResponse(null, { status: 303, headers: { Location: destination } });
}
