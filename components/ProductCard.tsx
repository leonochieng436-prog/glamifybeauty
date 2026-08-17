"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Eye, Heart, ShoppingBag, Star } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Product, formatKsh } from "@/lib/data";
import { useCart } from "@/lib/cart-context";

const WHATSAPP_NUMBER = "+254738783355";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const wishlisted = isWishlisted(product.slug);
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello! I'm interested in ordering the ${product.name}. Is it available?`,
  )}`;

  return (
    <motion.article
      className="group flex h-full flex-col overflow-hidden rounded-none border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      whileHover={{ y: -2 }}
      transition={{ duration: 0.25 }}
    >
      <div className="relative overflow-hidden bg-white">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Link href={`/product/${product.slug}`} className="absolute inset-0 z-0" aria-label={`View ${product.name}`}>
            <span className="sr-only">View {product.name}</span>
          </Link>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {discount ? (
              <span className="rounded-full bg-black/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-paper">
                -{discount}%
              </span>
            ) : product.tag ? (
              <span className="rounded-full bg-black/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-paper">
                {product.tag}
              </span>
            ) : null}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product);
            }}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-paper transition-all duration-300 hover:bg-black/70"
          >
            <Heart size={16} className={wishlisted ? "fill-amber-300 text-amber-300" : "text-paper"} />
          </button>
          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/70 px-2 py-1 opacity-0 transition-all duration-300 group-hover:opacity-100">
            <Link
              href={`/product/${product.slug}`}
              aria-label={`View details for ${product.name}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-paper transition hover:bg-white/15"
            >
              <Eye size={18} />
            </Link>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                addToCart(product);
              }}
              disabled={product.stock === "Sold Out"}
              aria-label="Add product to cart"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-paper transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ShoppingBag size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="hidden md:flex items-center justify-between gap-3">
          <span className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#4B5563]">
            {product.category}
          </span>
          <span className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#16A34A]">
            {product.stock}
          </span>
        </div>

        <div className="space-y-2">
          <Link href={`/product/${product.slug}`}>
            <h3 className="text-[15px] font-semibold leading-6 text-[#111111] transition-colors duration-200 group-hover:text-[#111111] overflow-hidden text-ellipsis max-h-[3rem]">
              {product.name}
            </h3>
          </Link>
          
        </div>

        <div className="hidden md:flex items-center gap-2 text-[12px] text-[#6B7280]">
          <Star size={14} className="text-[#C9A227]" />
          <span className="font-semibold text-[#111111]">{product.rating}</span>
          <span>({product.reviews} reviews)</span>
        </div>

        <div className="mt-auto space-y-3">
          <div className="flex items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="text-[18px] font-bold text-[#111111]">{formatKsh(product.price)}</p>
              {product.oldPrice ? (
                <p className="hidden md:block text-[13px] text-[#6B7280] line-through">{formatKsh(product.oldPrice)}</p>
              ) : null}
            </div>
          </div>

          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label="Order Now via WhatsApp"
            className="inline-flex h-12 w-full items-center justify-center rounded-none bg-[#25D366] px-4 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#1ebe56]"
          >
            <FaWhatsapp className="mr-2 text-white" />
            <span>Order Now</span>
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}
