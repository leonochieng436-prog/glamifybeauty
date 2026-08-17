"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { BsWhatsapp } from "react-icons/bs";
import { useCart } from "@/lib/cart-context";

const announcements = [
  "Free Shipping Above Ksh 5,000",
  "100% Authentic Beauty Products",
  "Same Day Delivery Nairobi",
  "Order Instantly via WhatsApp",
];

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [tickerIndex, setTickerIndex] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { wishlist, count, setCartOpen } = useCart();

  useEffect(() => {
    const id = setInterval(() => setTickerIndex((i) => (i + 1) % announcements.length), 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="bg-ink text-paper text-xs md:text-sm">
        <div className="max-w-7xl mx-auto h-9 flex items-center justify-between overflow-hidden px-4 md:px-6">
          <div className="flex items-center gap-3 font-medium tracking-wide">
            <BsWhatsapp size={16} />
            <Link
              href="https://wa.me/254738783355?text=Hi%20Glamify%20Beauty%2C%20I%20need%20help%20with%20an%20order"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-rose-gold-dark transition-colors"
            >
              Chat with us on WhatsApp
            </Link>
          </div>
          <span key={tickerIndex} className="animate-[fadeIn_0.4s_ease] font-medium tracking-wide">
            {announcements[tickerIndex]}
          </span>
        </div>
      </div>

      {/* Main navbar */}
      <div className="glass border-b border-black/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 h-[4.5rem] py-3">
          <button
            className="md:hidden p-2 -ml-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          <Link href="/" className="flex items-center select-none">
              <Image
                src="/images/glamimg-removebg-preview.png"
                alt="Glamify Beauty Logo"
                width={320}
                height={100}
                priority
                className="h-64 w-auto mt-4 object-contain"
              />
          </Link>

          <nav className="hidden md:flex items-center gap-8 font-body text-sm tracking-wide">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="relative py-2 text-ink/80 hover:text-ink transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-rose-gold-dark after:transition-all hover:after:w-full"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 md:gap-3">
            <button aria-label="Search" className="p-2 rounded-full hover:bg-blush transition-colors">
              <Search size={19} />
            </button>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative p-2 rounded-full hover:bg-blush transition-colors"
            >
              <Heart size={19} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-ink text-paper text-[10px] w-4 h-4 rounded-full grid place-items-center">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button
              aria-label="Cart"
              onClick={() => setCartOpen(true)}
              className="relative p-2 rounded-full hover:bg-blush transition-colors"
            >
              <ShoppingBag size={19} />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-rose-gold-dark text-paper text-[10px] w-4 h-4 rounded-full grid place-items-center">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-ink/40" onClick={() => setMobileOpen(false)}>
          <div
            className="absolute left-0 top-0 h-full w-72 bg-paper shadow-soft p-6 flex flex-col gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="self-end p-2" onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X size={22} />
            </button>
            <nav className="flex flex-col gap-5 font-display text-xl">
              {links.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}>
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
