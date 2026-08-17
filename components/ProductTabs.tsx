"use client";

import { useState } from "react";
import { products } from "@/lib/data";
import ProductCard from "./ProductCard";

const tabs = ["Latest Products", "Best Sellers", "Featured", "New Arrivals", "Sale"] as const;

export default function ProductTabs() {
  const [active, setActive] = useState<(typeof tabs)[number]>("Latest Products");

  const filtered = products.filter((p) => {
    if (active === "Best Sellers") return p.tag === "Best Seller";
    if (active === "Featured") return p.tag === "Featured";
    if (active === "New Arrivals") return p.tag === "New";
    if (active === "Sale") return !!p.oldPrice;
    return true;
  });

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex flex-col items-center text-center mb-10">
        <span className="text-xs tracking-[0.2em] uppercase text-rose-gold-dark font-semibold">Curated For You</span>
        <h2 className="font-display text-3xl md:text-4xl mt-3 mb-8">Our Product Collection</h2>
        <div className="flex flex-wrap justify-center gap-2 no-scrollbar">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`px-5 py-2.5 rounded-full text-sm transition-colors ${
                active === t ? "bg-ink text-paper" : "bg-haze text-ink/60 hover:bg-blush"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {(filtered.length ? filtered : products).slice(0, 8).map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}
