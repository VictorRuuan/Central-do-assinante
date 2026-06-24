import { NextResponse } from "next/server";
import { createMockSession } from "@/lib/auth";

export async function POST() {
  await createMockSession();
  return NextResponse.json({ ok: true });
}
