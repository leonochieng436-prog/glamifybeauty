import Link from "next/link";
import { Instagram, Facebook, Twitter, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper/80">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <p className="font-display text-2xl text-paper mb-3">
            Glamify <span className="italic text-rose-gold">Beauty</span>
          </p>
          <p className="text-sm leading-relaxed mb-5">
            Glow Beyond Beauty. Authentic skincare, makeup, fragrance and wellness — delivered across Kenya.
          </p>
          <div className="flex gap-3">
            {[Instagram, Facebook, Twitter, MessageCircle].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full border border-paper/20 grid place-items-center hover:bg-rose-gold hover:text-ink hover:border-rose-gold transition-colors"
                aria-label="Social link"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-display text-lg text-paper mb-4">Company</p>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-rose-gold">About Us</Link></li>
            <li><Link href="/blog" className="hover:text-rose-gold">Beauty Blog</Link></li>
            <li><Link href="/contact" className="hover:text-rose-gold">Contact</Link></li>
            <li><Link href="/faq" className="hover:text-rose-gold">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-display text-lg text-paper mb-4">Customer Service</p>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/wishlist" className="hover:text-rose-gold">Wishlist</Link></li>
            <li><Link href="/cart" className="hover:text-rose-gold">Cart</Link></li>
            <li><Link href="/privacy" className="hover:text-rose-gold">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-rose-gold">Terms &amp; Conditions</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-display text-lg text-paper mb-4">Categories</p>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/categories" className="hover:text-rose-gold">Skincare</Link></li>
            <li><Link href="/categories" className="hover:text-rose-gold">Makeup</Link></li>
            <li><Link href="/categories" className="hover:text-rose-gold">Fragrance</Link></li>
            <li><Link href="/categories" className="hover:text-rose-gold">Supplements</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-paper/50">
          <p>© 2026 Glamify Beauty. All rights reserved.</p>
          <p>M-Pesa · Visa · Mastercard · Cash on Delivery</p>
        </div>
      </div>
    </footer>
  );
}
