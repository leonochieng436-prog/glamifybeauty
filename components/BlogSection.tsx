import Image from "next/image";
import NextLink from "next/link";
import { blogPosts } from "@/lib/data";

export default function BlogSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <span className="text-xs tracking-[0.2em] uppercase text-rose-gold-dark font-semibold">Beauty Tips</span>
        <h2 className="font-display text-3xl md:text-4xl mt-3">From The Journal</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <article key={post.title} className="group">
            <div className="relative aspect-[4/3] rounded-xl3 overflow-hidden mb-4">
              <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <p className="text-xs text-ink/40 mb-2">{post.date}</p>
            <h3 className="font-display text-xl mb-2">{post.title}</h3>
            <p className="text-sm text-ink/60 mb-4 leading-relaxed">{post.excerpt}</p>
            <NextLink href="/blog" className="text-sm font-medium border-b border-ink pb-0.5 hover:text-rose-gold-dark hover:border-rose-gold-dark transition-colors">
              Read More
            </NextLink>
          </article>
        ))}
      </div>
    </section>
  );
}
