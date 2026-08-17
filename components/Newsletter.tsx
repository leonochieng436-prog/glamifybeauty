

"use client";

export default function Newsletter() {
  return (
    <section className="bg-blush">
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h2 className="font-display text-3xl md:text-4xl mb-3">Join The Glow List</h2>
        <p className="text-ink/60 mb-8 max-w-md mx-auto">
          Get early access to new drops, exclusive discounts and beauty tips straight to your inbox.
        </p>
        <form
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            required
            placeholder="Enter your email"
            className="flex-1 px-5 py-3.5 rounded-full border border-ink/10 bg-paper focus:outline-none"
          />
          <button className="px-7 py-3.5 rounded-full bg-ink text-paper hover:bg-rose-gold-dark transition-colors">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
