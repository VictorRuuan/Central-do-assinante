import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      ok: true,
      status: "PENDENTE",
      message: "Upload mockado registrado para analise interna.",
    },
    { status: 201 },
  );
}
