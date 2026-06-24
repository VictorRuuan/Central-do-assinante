import { NextResponse } from "next/server";
import { ixc } from "@/lib/ixc";
import { mockSubscriber } from "@/lib/mock-data";

export async function GET() {
  const plan = await ixc.getCustomerPlan(mockSubscriber.ixcCustomerId);
  return NextResponse.json({ plan });
}
