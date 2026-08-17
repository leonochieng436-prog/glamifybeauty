import { Star, BadgeCheck } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Reviews() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <span className="text-xs tracking-[0.2em] uppercase text-rose-gold-dark font-semibold">Testimonials</span>
        <h2 className="font-display text-3xl md:text-4xl mt-3">Loved By Our Customers</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div key={t.name} className="glass rounded-xl3 p-7 shadow-soft">
            <div className="flex text-rose-gold-dark mb-4">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="text-sm text-ink/70 leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-rose-gradient grid place-items-center font-display text-sm">
                {t.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium">{t.name}</p>
                {t.verified && (
                  <p className="text-[11px] text-ink/40 flex items-center gap-1">
                    <BadgeCheck size={12} /> Verified Purchase
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
