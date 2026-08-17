"use client";

import Link from "next/link";
import Image from "next/image";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCart, DELIVERY_FEE } from "@/lib/cart-context";
import { formatKsh } from "@/lib/data";

export default function CartDrawer() {
  const { items, isCartOpen, setCartOpen, updateQty, removeFromCart, subtotal } = useCart();
  const total = items.length ? subtotal + DELIVERY_FEE : 0;

  return (
    <div
      className={`fixed inset-0 z-[70] transition-opacity ${
        isCartOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!isCartOpen}
    >
      <div className="absolute inset-0 bg-ink/40" onClick={() => setCartOpen(false)} />
      <div
        className={`absolute right-0 top-0 h-full w-full sm:w-[420px] bg-paper shadow-soft flex flex-col transition-transform duration-300 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-black/5">
          <h2 className="font-display text-xl">Your Bag ({items.length})</h2>
          <button onClick={() => setCartOpen(false)} aria-label="Close cart" className="p-2 -mr-2">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {items.length === 0 ? (
            <div className="text-center py-20 text-ink/60">
              <p className="font-display text-lg mb-2">Your bag is empty</p>
              <p className="text-sm">Add a few favorites to get started.</p>
            </div>
          ) : (
            items.map(({ product, qty }) => (
              <div key={product.slug} className="flex gap-4">
                <div className="relative w-20 h-20 rounded-xl2 overflow-hidden bg-haze shrink-0">
                  <Image src={product.image} alt={product.name} fill sizes="80px" className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{product.name}</p>
                  <p className="text-xs text-ink/50 mb-2">{product.brand}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-black/10 rounded-full">
                      <button
                        className="p-1.5"
                        onClick={() => updateQty(product.slug, qty - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="text-xs w-5 text-center">{qty}</span>
                      <button
                        className="p-1.5"
                        onClick={() => updateQty(product.slug, qty + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <span className="text-sm font-semibold">{formatKsh(product.price * qty)}</span>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(product.slug)}
                  aria-label="Remove item"
                  className="text-ink/30 hover:text-ink self-start p-1"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-5 border-t border-black/5 space-y-3">
            <div className="flex justify-between text-sm text-ink/60">
              <span>Subtotal</span>
              <span>{formatKsh(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-ink/60">
              <span>Delivery</span>
              <span>{formatKsh(DELIVERY_FEE)}</span>
            </div>
            <div className="flex justify-between font-display text-lg pt-2 border-t border-black/5">
              <span>Total</span>
              <span>{formatKsh(total)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setCartOpen(false)}
              className="block text-center bg-ink text-paper rounded-full py-3.5 mt-2 hover:bg-rose-gold-dark transition-colors"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
