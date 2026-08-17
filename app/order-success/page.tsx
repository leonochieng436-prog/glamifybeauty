import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ method?: string; ref?: string }>;
}) {
  const params = await searchParams;
  const method = params.method;
  const ref = params.ref;

  return (
    <div className="max-w-lg mx-auto px-6 py-24 text-center">
      <div className="w-20 h-20 rounded-full bg-blush grid place-items-center mx-auto mb-6">
        <CheckCircle2 size={36} className="text-rose-gold-dark" />
      </div>
      <h1 className="font-display text-3xl mb-3">
        {method === "mpesa" ? "Payment Request Sent" : "Order Received"}
      </h1>
      <p className="text-ink/60 mb-2">
        {method === "mpesa"
          ? "Check your phone and enter your M-Pesa PIN to complete the payment."
          : "Your order details have been sent via WhatsApp — we&apos;ll confirm shortly."}
      </p>
      {ref && <p className="text-xs text-ink/40 mb-8">Reference: {ref}</p>}
      <Link href="/shop" className="inline-block px-8 py-3.5 bg-ink text-paper rounded-full hover:bg-rose-gold-dark transition-colors">
        Continue Shopping
      </Link>
    </div>
  );
}
