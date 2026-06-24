import { NextResponse } from "next/server";
import { ixc } from "@/lib/ixc";
import { mockSubscriber } from "@/lib/mock-data";

export async function GET() {
  const contracts = await ixc.getCustomerContracts(mockSubscriber.ixcCustomerId);
  return NextResponse.json({ contracts });
}
