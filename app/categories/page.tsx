import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data";

export default function CategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="font-display text-4xl mb-10 text-center">Shop by Category</h1>
      <div className="grid md:grid-cols-2 gap-10">
        {categories.map((cat) => (
          <div key={cat.name} className="flex gap-6 items-center rounded-xl3 overflow-hidden border border-black/5 p-4">
            <div className="relative w-32 h-32 rounded-xl2 overflow-hidden shrink-0">
              <Image src={cat.image} alt={cat.name} fill sizes="128px" className="object-cover" />
            </div>
            <div>
              <p className="font-display text-2xl mb-1">{cat.name}</p>
              <p className="text-xs text-ink/40 mb-3">{cat.count} products</p>
              <div className="flex flex-wrap gap-2">
                {cat.sub.map((s) => (
                  <Link key={s} href="/shop" className="text-xs px-3 py-1.5 bg-haze rounded-full hover:bg-blush transition-colors">
                    {s}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
