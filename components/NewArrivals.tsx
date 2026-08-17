"use client";

import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products, Product } from "@/lib/data";

function uniqueBySlug(list: Product[]) {
  const seen = new Set<string>();
  return list.filter((p) => {
    if (seen.has(p.slug)) return false;
    seen.add(p.slug);
    return true;
  });
}

export default function NewArrivals() {
  const newOnes = products.filter((p) => p.tag === "New");
  const topRated = [...products].sort((a, b) => b.rating - a.rating);

  const items = uniqueBySlug([...newOnes, ...topRated.filter((p) => !newOnes.includes(p))]).slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-display text-2xl">New Arrivals</h2>
        <Link href="/shop" className="text-sm text-ink/60 hover:text-ink">View all</Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {items.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}
