import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-6 py-32 text-center">
      <h1 className="font-display text-5xl mb-4">404</h1>
      <p className="text-ink/60 mb-8">We couldn&apos;t find the page you&apos;re looking for.</p>
      <Link href="/" className="inline-block px-8 py-3.5 bg-ink text-paper rounded-full hover:bg-rose-gold-dark transition-colors">
        Back to Home
      </Link>
    </div>
  );
}
