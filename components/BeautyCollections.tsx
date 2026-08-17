import Link from "next/link";
import Image from "next/image";

const banners = [
  { title: "Luxury Skincare", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700&q=80" },
  { title: "Luxury Makeup", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=700&q=80" },
  { title: "Hair Essentials", image: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=700&q=80" },
  { title: "Beauty Supplements", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=700&q=80" },
];

export default function BeautyCollections() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <span className="text-xs tracking-[0.2em] uppercase text-rose-gold-dark font-semibold">Curated Edits</span>
        <h2 className="font-display text-3xl md:text-4xl mt-3">Beauty Collections</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {banners.map((b) => (
          <Link key={b.title} href="/shop" className="relative group rounded-xl3 overflow-hidden aspect-[4/3]">
            <Image src={b.image} alt={b.title} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 text-paper">
              <p className="font-display text-2xl mb-1">{b.title}</p>
              <span className="text-xs border-b border-paper/60 pb-0.5">Shop the edit →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
