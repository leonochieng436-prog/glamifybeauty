import Image from "next/image";
import { blogPosts } from "@/lib/data";

export default function BlogPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="font-display text-4xl mb-10 text-center">Beauty Tips &amp; Journal</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <article key={post.title} className="group cursor-pointer">
            <div className="relative aspect-[4/3] rounded-xl3 overflow-hidden mb-4">
              <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <p className="text-xs text-ink/40 mb-2">{post.date}</p>
            <h2 className="font-display text-xl mb-2">{post.title}</h2>
            <p className="text-sm text-ink/60 leading-relaxed">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
