"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import ProductCard from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="font-display text-3xl md:text-4xl mb-10">Your Wishlist</h1>
      {wishlist.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-ink/60 mb-6">You haven&apos;t saved any products yet.</p>
          <Link href="/shop" className="inline-block px-8 py-3.5 bg-ink text-paper rounded-full hover:bg-rose-gold-dark transition-colors">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {wishlist.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
