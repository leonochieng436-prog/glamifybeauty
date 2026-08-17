import { NextRequest, NextResponse } from "next/server";

/**
 * Safaricom Daraja M-Pesa STK Push
 * -----------------------------------------------------------------
 * This route is a working template — plug in your Daraja credentials
 * as environment variables and it will trigger a real STK push.
 *
 * Required env vars (set in .env.local, never commit them):
 *   MPESA_CONSUMER_KEY
 *   MPESA_CONSUMER_SECRET
 *   MPESA_SHORTCODE          (Paybill / Till number)
 *   MPESA_PASSKEY
 *   MPESA_CALLBACK_URL       (publicly reachable HTTPS endpoint)
 *   MPESA_ENV                "sandbox" | "production"
 * -----------------------------------------------------------------
 */

function timestamp() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    d.getFullYear().toString() +
    pad(d.getMonth() + 1) +
    pad(d.getDate()) +
    pad(d.getHours()) +
    pad(d.getMinutes()) +
    pad(d.getSeconds())
  );
}

function baseUrl() {
  return process.env.MPESA_ENV === "production"
    ? "https://api.safaricom.co.ke"
    : "https://sandbox.safaricom.co.ke";
}

async function getAccessToken() {
  const key = process.env.MPESA_CONSUMER_KEY;
  const secret = process.env.MPESA_CONSUMER_SECRET;
  if (!key || !secret) throw new Error("Missing M-Pesa API credentials");

  const auth = Buffer.from(`${key}:${secret}`).toString("base64");
  const res = await fetch(`${baseUrl()}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` },
  });
  if (!res.ok) throw new Error("Failed to authenticate with Daraja");
  const data = await res.json();
  return data.access_token as string;
}

export async function POST(req: NextRequest) {
  try {
    const { phone, amount } = await req.json();
    if (!phone || !amount) {
      return NextResponse.json({ message: "Phone and amount are required" }, { status: 400 });
    }

    const shortcode = process.env.MPESA_SHORTCODE;
    const passkey = process.env.MPESA_PASSKEY;
    const callbackUrl = process.env.MPESA_CALLBACK_URL;

    // Demo mode: no credentials configured yet — simulate a successful STK push
    // so the storefront flow can be tested end to end before Daraja is wired up.
    if (!shortcode || !passkey || !callbackUrl || !process.env.MPESA_CONSUMER_KEY) {
      return NextResponse.json({
        demo: true,
        checkoutRequestId: `DEMO-${Date.now()}`,
        message: "M-Pesa credentials not configured — running in demo mode.",
      });
    }

    const ts = timestamp();
    const password = Buffer.from(`${shortcode}${passkey}${ts}`).toString("base64");
    const normalizedPhone = phone.replace(/^0/, "254").replace(/^\+/, "");
    const token = await getAccessToken();

    const res = await fetch(`${baseUrl()}/mpesa/stkpush/v1/processrequest`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: password,
        Timestamp: ts,
        TransactionType: "CustomerPayBillOnline",
        Amount: Math.round(amount),
        PartyA: normalizedPhone,
        PartyB: shortcode,
        PhoneNumber: normalizedPhone,
        CallBackURL: callbackUrl,
        AccountReference: "Glamify Beauty",
        TransactionDesc: "Glamify Beauty Order",
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json({ message: data?.errorMessage || "STK push failed" }, { status: 502 });
    }

    return NextResponse.json({ checkoutRequestId: data.CheckoutRequestID, raw: data });
  } catch (err) {
    return NextResponse.json({ message: "Unexpected error initiating payment" }, { status: 500 });
  }
}
