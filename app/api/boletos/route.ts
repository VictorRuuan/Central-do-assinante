import { NextResponse } from "next/server";
import { ixc } from "@/lib/ixc";
import { mockSubscriber } from "@/lib/mock-data";

export async function GET() {
  const invoices = await ixc.getCustomerInvoices(mockSubscriber.ixcCustomerId);
  return NextResponse.json({ invoices });
}
