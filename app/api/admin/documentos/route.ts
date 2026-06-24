import { NextResponse } from "next/server";
import { mockDocuments } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ documents: mockDocuments });
}
