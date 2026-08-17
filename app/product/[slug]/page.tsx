import { notFound } from "next/navigation";
import { products, formatKsh } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import ProductActions from "@/components/ProductActions";
import ProductGallery from "@/components/ProductGallery";
import { Star, Truck, ShieldCheck, RotateCcw } from "lucide-react";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const product = products.find((p) => p.slug === resolvedParams.slug);
  if (!product) return notFound();

  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <p className="text-xs text-ink/40 mb-8">
        Shop / {product.category} / <span className="text-ink">{product.name}</span>
      </p>

      <div className="grid md:grid-cols-2 gap-14">
        <ProductGallery image={product.image} name={product.name} />

        <div>
          <p className="text-xs uppercase tracking-wide text-rose-gold-dark font-semibold mb-2">{product.brand}</p>
          <h1 className="font-display text-3xl md:text-4xl mb-3">{product.name}</h1>
          <div className="flex items-center gap-2 mb-5">
            <div className="flex text-rose-gold-dark">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={15} fill={i < Math.round(product.rating) ? "currentColor" : "none"} />
              ))}
            </div>
            <span className="text-sm text-ink/50">{product.rating} ({product.reviews} reviews)</span>
          </div>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="font-display text-3xl">{formatKsh(product.price)}</span>
            {product.oldPrice && (
              <span className="text-ink/40 line-through text-lg">{formatKsh(product.oldPrice)}</span>
            )}
          </div>

          <p className="text-ink/60 leading-relaxed mb-8">{product.description}</p>

          <ProductActions product={product} />

          <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-black/5 text-center">
            <div>
              <Truck size={18} className="mx-auto mb-2" />
              <p className="text-xs text-ink/50">Fast Delivery</p>
            </div>
            <div>
              <ShieldCheck size={18} className="mx-auto mb-2" />
              <p className="text-xs text-ink/50">100% Authentic</p>
            </div>
            <div>
              <RotateCcw size={18} className="mx-auto mb-2" />
              <p className="text-xs text-ink/50">Easy Returns</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-10 mt-16 pt-16 border-t border-black/5">
        <div>
          <h2 className="font-display text-2xl mb-4">Key Benefits</h2>
          <ul className="space-y-2">
            {product.benefits.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm text-ink/70">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-gold-dark mt-1.5 shrink-0" /> {b}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl mb-4">Ingredients</h2>
          <p className="text-sm text-ink/70 leading-relaxed">{product.ingredients}</p>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20 pt-16 border-t border-black/5">
          <h2 className="font-display text-2xl mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
