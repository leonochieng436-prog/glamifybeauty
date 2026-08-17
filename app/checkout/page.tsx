"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCart, DELIVERY_FEE } from "@/lib/cart-context";
import { formatKsh } from "@/lib/data";
import { Loader2, MessageCircle } from "lucide-react";

const schema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  phone: z.string().min(10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  county: z.string().min(2, "Select your county"),
  town: z.string().min(2, "Enter your town"),
  address: z.string().min(4, "Enter your delivery address"),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const total = subtotal + DELIVERY_FEE;
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "pending">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  function orderViaWhatsApp(values: FormValues) {
    setStatus("pending");
    const lines = [
      "Hello Glamify Beauty.",
      "I'd like to place an order.",
      "",
      `Customer Name: ${values.fullName}`,
      `Phone: ${values.phone}`,
      "",
      "Products:",
      ...items.map((i) => `• ${i.product.name} x${i.qty}`),
      "",
      `Delivery Address: ${values.address}, ${values.town}, ${values.county}`,
      "",
      `Subtotal: ${formatKsh(subtotal)}`,
      `Delivery Fee: ${formatKsh(DELIVERY_FEE)}`,
      `Total: ${formatKsh(total)}`,
      "",
      "Please confirm my order.",
    ];
    const message = encodeURIComponent(lines.join("\n"));
    window.open(`https://wa.me/254738783355?text=${message}`, "_blank");
    router.push("/order-success?method=whatsapp");
  }

  function onSubmit(values: FormValues) {
    orderViaWhatsApp(values);
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-3xl mb-3">Nothing to check out</h1>
        <p className="text-ink/60">Your bag is empty — add some products first.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="font-display text-3xl md:text-4xl mb-10">Checkout</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-[1fr_360px] gap-10">
        <div className="space-y-8">
          <div>
            <h2 className="font-display text-xl mb-4">Customer Details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Full Name" error={errors.fullName?.message}>
                <input {...register("fullName")} className="input" placeholder="Jane Wanjiku" />
              </Field>
              <Field label="Phone Number" error={errors.phone?.message}>
                <input {...register("phone")} className="input" placeholder="07XX XXX XXX" />
              </Field>
              <Field label="Email (optional)" error={errors.email?.message}>
                <input {...register("email")} className="input" placeholder="jane@email.com" />
              </Field>
              <Field label="County" error={errors.county?.message}>
                <input {...register("county")} className="input" placeholder="Nairobi" />
              </Field>
              <Field label="Town" error={errors.town?.message}>
                <input {...register("town")} className="input" placeholder="Westlands" />
              </Field>
              <Field label="Delivery Address" error={errors.address?.message}>
                <input {...register("address")} className="input" placeholder="Street, Building, House No." />
              </Field>
            </div>
            <div className="mt-4">
              <Field label="Order Notes (optional)">
                <textarea {...register("notes")} rows={3} className="input" placeholder="Leave at the gate, call on arrival, etc." />
              </Field>
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl mb-4">Payment Method</h2>
            <div className="p-4 rounded-xl2 border border-ink bg-blush/40 flex items-center gap-3">
              <MessageCircle size={20} />
              <div>
                <p className="font-medium text-sm">Order via WhatsApp</p>
                <p className="text-xs text-ink/50">Confirm your order in chat</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-haze rounded-xl3 p-7 h-fit sticky top-28">
          <h2 className="font-display text-xl mb-5">Order Summary</h2>
          <div className="space-y-3 max-h-56 overflow-y-auto pr-1 mb-4">
            {items.map(({ product, qty }) => (
              <div key={product.slug} className="flex justify-between text-sm">
                <span className="text-ink/70 truncate pr-2">{product.name} × {qty}</span>
                <span className="shrink-0">{formatKsh(product.price * qty)}</span>
              </div>
            ))}
          </div>
          <div className="space-y-3 text-sm border-t border-black/10 pt-4">
            <div className="flex justify-between text-ink/60">
              <span>Subtotal</span>
              <span>{formatKsh(subtotal)}</span>
            </div>
            <div className="flex justify-between text-ink/60">
              <span>Delivery Fee</span>
              <span>{formatKsh(DELIVERY_FEE)}</span>
            </div>
            <div className="flex justify-between font-display text-lg pt-3 border-t border-black/10">
              <span>Grand Total</span>
              <span>{formatKsh(total)}</span>
            </div>
          </div>
          <button
            type="submit"
            disabled={status === "pending"}
            className="w-full flex items-center justify-center gap-2 bg-ink text-paper rounded-full py-3.5 mt-6 hover:bg-rose-gold-dark transition-colors disabled:opacity-60"
          >
            {status === "pending" && <Loader2 size={16} className="animate-spin" />}
            {status === "pending" ? "Opening WhatsApp..." : "Order via WhatsApp"}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-ink/60 mb-1.5">{label}</span>
      {children}
      {error && <span className="block text-xs text-red-500 mt-1">{error}</span>}
    </label>
  );
}
