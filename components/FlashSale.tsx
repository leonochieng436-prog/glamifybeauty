"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { products } from "@/lib/data";
import ProductCard from "./ProductCard";

function useCountdown(hours: number) {
  const [target] = useState(() => Date.now() + hours * 3600 * 1000);
  const [remaining, setRemaining] = useState(target - Date.now());

  useEffect(() => {
    const id = setInterval(() => setRemaining(Math.max(0, target - Date.now())), 1000);
    return () => clearInterval(id);
  }, [target]);

  const h = Math.floor(remaining / 3600000);
  const m = Math.floor((remaining % 3600000) / 60000);
  const s = Math.floor((remaining % 60000) / 1000);
  return { h, m, s };
}

export default function FlashSale() {
  const { h, m, s } = useCountdown(18);
  const saleProducts = products.filter((p) => p.oldPrice).slice(0, 4);

  return (
    <section className="bg-ink text-paper">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex gap-3">
              {[['Hrs', h], ['Min', m], ['Sec', s]].map(([label, val]) => (
                <div key={label as string} className="w-16 text-center bg-white/10 rounded-xl2 py-3">
                  <p className="font-display text-2xl">{String(val).padStart(2, '0')}</p>
                  <p className="text-[10px] uppercase tracking-wide text-paper/50">{label}</p>
                </div>
              ))}
            </div>
            <div>
              <span className="text-xs tracking-[0.2em] uppercase text-rose-gold font-semibold">Limited Time</span>
              <h2 className="font-display text-3xl md:text-4xl mt-3">Flash Sale</h2>
              <p className="text-xs text-paper/50 mt-3">Only a few pieces left in select items — grab yours before they&apos;re gone.</p>
            </div>
          </div>
          <div>
            <Link href="/shop" className="inline-block px-8 py-3.5 border border-paper/30 rounded-full hover:bg-paper hover:text-ink transition-colors">
              View All Deals
            </Link>
          </div>
        </div>

        <div className="w-full h-1.5 bg-white/10 rounded-full mb-10 overflow-hidden">
          <div className="h-full bg-rose-gold rounded-full w-2/3 animate-pulse" />
        </div>

        
      </div>
    </section>
  );
}
