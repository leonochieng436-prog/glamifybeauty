import Image from "next/image";

const images = [
  "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&q=80",
  "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&q=80",
  "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500&q=80",
  "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80",
  "https://images.unsplash.com/photo-1600428853876-fb5a850b444c?w=500&q=80",
  "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500&q=80",
];

export default function InstagramGallery() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-10">
        <span className="text-xs tracking-[0.2em] uppercase text-rose-gold-dark font-semibold">@glamifybeauty</span>
        <h2 className="font-display text-3xl md:text-4xl mt-3">Follow Our Glow</h2>
      </div>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {images.map((src, i) => (
          <div key={i} className="relative aspect-square rounded-xl2 overflow-hidden group">
            <Image src={src} alt="Instagram post" fill sizes="(max-width: 768px) 33vw, 16vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors" />
          </div>
        ))}
      </div>
    </section>
  );
}
