"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart, DELIVERY_FEE } from "@/lib/cart-context";
import { formatKsh } from "@/lib/data";

export default function CartPage() {
  const { items, updateQty, removeFromCart, subtotal } = useCart();
  const total = items.length ? subtotal + DELIVERY_FEE : 0;

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-3xl mb-3">Your bag is empty</h1>
        <p className="text-ink/60 mb-8">Looks like you haven&apos;t added anything to your bag yet.</p>
        <Link href="/shop" className="inline-block px-8 py-3.5 bg-ink text-paper rounded-full hover:bg-rose-gold-dark transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="font-display text-3xl md:text-4xl mb-10">Your Shopping Bag</h1>
      <div className="grid md:grid-cols-[1fr_340px] gap-10">
        <div className="space-y-5">
          {items.map(({ product, qty }) => (
            <div key={product.slug} className="flex gap-5 border-b border-black/5 pb-5">
              <div className="relative w-24 h-24 rounded-xl2 overflow-hidden bg-haze shrink-0">
                <Image src={product.image} alt={product.name} fill sizes="96px" className="object-cover" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-ink/40 uppercase">{product.brand}</p>
                <p className="font-medium">{product.name}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-black/10 rounded-full">
                    <button className="p-2" onClick={() => updateQty(product.slug, qty - 1)} aria-label="Decrease quantity">
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center text-sm">{qty}</span>
                    <button className="p-2" onClick={() => updateQty(product.slug, qty + 1)} aria-label="Increase quantity">
                      <Plus size={14} />
                    </button>
                  </div>
                  <span className="font-semibold">{formatKsh(product.price * qty)}</span>
                </div>
              </div>
              <button onClick={() => removeFromCart(product.slug)} aria-label="Remove item" className="text-ink/30 hover:text-ink self-start">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-haze rounded-xl3 p-7 h-fit sticky top-28">
          <h2 className="font-display text-xl mb-5">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-ink/60">
              <span>Subtotal</span>
              <span>{formatKsh(subtotal)}</span>
            </div>
            <div className="flex justify-between text-ink/60">
              <span>Delivery</span>
              <span>{formatKsh(DELIVERY_FEE)}</span>
            </div>
            <div className="flex justify-between font-display text-lg pt-3 border-t border-black/10">
              <span>Total</span>
              <span>{formatKsh(total)}</span>
            </div>
          </div>
          <Link
            href="/checkout"
            className="block text-center bg-ink text-paper rounded-full py-3.5 mt-6 hover:bg-rose-gold-dark transition-colors"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
