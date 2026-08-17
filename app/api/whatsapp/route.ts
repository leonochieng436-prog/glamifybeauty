import { NextRequest, NextResponse } from "next/server";

// Optional server-side helper for logging WhatsApp checkout orders
// before redirecting the customer to wa.me. The frontend currently
// builds the message and opens WhatsApp directly (see app/checkout).
export async function POST(req: NextRequest) {
  const order = await req.json();
  // Persist `order` to your database / order management system here.
  return NextResponse.json({ received: true, order });
}
