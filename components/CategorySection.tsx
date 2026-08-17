import Link from "next/link";
import Image from "next/image";
import { categories } from "@/lib/data";

export default function CategorySection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <span className="text-xs tracking-[0.2em] uppercase text-rose-gold-dark font-semibold">
          Shop by Category
        </span>
        <h2 className="font-display text-3xl md:text-4xl mt-3">Find Your Everyday Ritual</h2>
      </div>
      <div className="grid grid-cols-6 gap-5 w-full">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href="/categories"
            className="group relative rounded-xl3 overflow-hidden shadow-soft min-w-0"
          >
            <div className="relative w-full aspect-[4/5]">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5 text-paper">
              <p className="font-display text-lg">{cat.name}</p>
              <p className="text-xs opacity-80">{cat.count} products</p>
            </div>
            <span className="absolute top-4 right-4 glass text-[11px] px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              Shop Now →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
