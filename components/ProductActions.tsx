"use client";

import { useState } from "react";
import { Heart, Share2, Minus, Plus } from "lucide-react";
import { Product } from "@/lib/data";
import { useCart } from "@/lib/cart-context";

export default function ProductActions({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const wishlisted = isWishlisted(product.slug);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center border border-black/10 rounded-full">
        <button className="p-3" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
          <Minus size={14} />
        </button>
        <span className="w-6 text-center text-sm">{qty}</span>
        <button className="p-3" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
          <Plus size={14} />
        </button>
      </div>
      <button
        onClick={() => addToCart(product, qty)}
        disabled={product.stock === "Sold Out"}
        className="flex-1 min-w-[160px] bg-ink text-paper rounded-full py-3.5 hover:bg-rose-gold-dark transition-colors disabled:opacity-30"
      >
        {product.stock === "Sold Out" ? "Sold Out" : "Add to Cart"}
      </button>
      <button
        onClick={() => toggleWishlist(product)}
        aria-label="Toggle wishlist"
        className="w-12 h-12 rounded-full border border-black/10 grid place-items-center hover:bg-blush transition-colors"
      >
        <Heart size={17} className={wishlisted ? "fill-ink text-ink" : ""} />
      </button>
      <button
        aria-label="Share"
        className="w-12 h-12 rounded-full border border-black/10 grid place-items-center hover:bg-blush transition-colors"
      >
        <Share2 size={17} />
      </button>
    </div>
  );
}
