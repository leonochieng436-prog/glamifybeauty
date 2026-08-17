import { brands } from "@/lib/data";

export default function BrandStrip() {
  const loop = [...brands, ...brands];
  return (
    <section className="py-14 border-y border-black/5 overflow-hidden bg-paper">
      <p className="text-center text-xs tracking-[0.2em] uppercase text-ink/40 font-semibold mb-8">
        Featured Brands
      </p>
      <div className="relative">
        <div className="flex gap-14 w-max animate-[marquee_28s_linear_infinite] whitespace-nowrap">
          {loop.map((b, i) => (
            <span key={i} className="font-display text-xl md:text-2xl text-ink/30 hover:text-ink transition-colors">
              {b}
            </span>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
