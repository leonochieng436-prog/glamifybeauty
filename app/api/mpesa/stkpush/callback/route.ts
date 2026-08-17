import { NextRequest, NextResponse } from "next/server";

// Daraja calls this URL after the customer enters their M-Pesa PIN.
// Wire this up to update the order status in your database.
export async function POST(req: NextRequest) {
  const body = await req.json();
  const resultCode = body?.Body?.stkCallback?.ResultCode;

  if (resultCode === 0) {
    // Payment succeeded — mark the matching order as Paid using
    // body.Body.stkCallback.CheckoutRequestID as the lookup key.
  } else {
    // Payment failed or was cancelled by the customer.
  }

  return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
}
