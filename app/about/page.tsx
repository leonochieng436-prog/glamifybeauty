"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Sparkles,
  Leaf,
  Globe2,
  ShieldCheck,
  Truck,
  MessageSquare,
  CreditCard,
  Heart,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Authentic Products",
    description: "Carefully sourced from trusted manufacturers and reputable brands.",
  },
  {
    icon: Leaf,
    title: "Premium Quality",
    description: "Quality-focused products selected for performance and customer satisfaction.",
  },
  {
    icon: Truck,
    title: "Fast & Reliable Delivery",
    description: "Secure packaging with timely delivery to your doorstep.",
  },
  {
    icon: MessageSquare,
    title: "Friendly Customer Support",
    description: "Responsive assistance before and after your purchase.",
  },
  {
    icon: CreditCard,
    title: "Secure Shopping",
    description: "Safe checkout experience with trusted payment methods.",
  },
  {
    icon: Heart,
    title: "Wide Beauty Selection",
    description: "Skincare, cosmetics, haircare, fragrances, wellness supplements, and accessories.",
  },
];

const stats = [
  { value: "500+", label: "Premium Products" },
  { value: "100+", label: "Trusted Brands" },
  { value: "5,000+", label: "Happy Customers" },
  { value: "98%", label: "Customer Satisfaction" },
];

const reasons = [
  "Carefully curated beauty collection",
  "Premium skincare and cosmetics",
  "Trending wellness products",
  "Competitive pricing",
  "Excellent customer service",
  "Regular offers and promotions",
  "Trusted shopping experience",
  "Products for every beauty routine",
];

export default function AboutPage() {
  return (
    <div className="bg-paper text-ink">
      <section className="relative overflow-hidden bg-[#111111] text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-transparent to-[#000000]/40 opacity-90" />
        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center gap-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/80">
              <Sparkles size={14} className="text-amber-300" />
              About Glamify Beauty
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight text-white">
              Beauty You Can Trust, Quality You Can See
            </h1>
            <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-white/70">
              Glamify Beauty is your trusted destination for premium beauty and wellness essentials. We
              handpick authentic products from reputable brands and bring them together in a curated
              collection designed to help you look and feel your best.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mx-auto max-w-md overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-4 shadow-soft backdrop-blur-xl"
          >
            <div className="absolute -left-8 top-10 h-24 w-24 rounded-full bg-amber-300/20 blur-3xl" />
            <div className="absolute right-0 top-12 h-16 w-16 rounded-full border border-white/10 bg-white/10 blur-2xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] shadow-glow">
              <Image
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1000&q=80"
                alt="Luxury beauty products"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="space-y-6"
          >
            <span className="text-sm uppercase tracking-[0.3em] text-ink/50">Our commitment</span>
            <h2 className="font-display text-3xl sm:text-4xl text-ink">Passion for beauty, quality, and confidence</h2>
            <p className="max-w-2xl text-base leading-8 text-ink/70">
              At Glamify Beauty, we believe beauty is an experience. Our mission is to make premium skincare,
              cosmetics, fragrances, supplements, and wellness essentials accessible through a trusted,
              elegant shopping experience. Every item is selected with care so you can shop confidently and
              enjoy results that feel luxurious.
            </p>
            <p className="max-w-2xl text-base leading-8 text-ink/70">
              From everyday self-care rituals to special occasion glamour, our collection supports every
              beauty routine with products that deliver performance, refinement, and authenticity.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className="rounded-3xl border border-ink/10 bg-white shadow-soft p-6 hover:-translate-y-1 hover:shadow-glow transition-transform"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display text-lg text-ink mb-2">{feature.title}</h3>
                  <p className="text-sm leading-7 text-ink/60">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#faf7f4] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid gap-8 xl:grid-cols-[1fr_1fr] xl:items-center">
            <div className="space-y-4">
              <span className="text-sm uppercase tracking-[0.3em] text-ink/50">Trusted by beauty lovers</span>
              <h2 className="font-display text-3xl sm:text-4xl text-ink">Numbers that reflect excellence</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6 }}
                  className="rounded-[28px] border border-ink/10 bg-white p-8 text-center shadow-soft"
                >
                  <p className="font-display text-4xl text-ink mb-2">{stat.value}</p>
                  <p className="text-sm uppercase tracking-[0.2em] text-ink/50">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="space-y-4">
            <span className="text-sm uppercase tracking-[0.3em] text-ink/50">Why choose us</span>
            <h2 className="font-display text-3xl sm:text-4xl text-ink">Designed for the modern beauty ritual</h2>
            <p className="max-w-xl text-base leading-8 text-ink/70">
              Every detail at Glamify Beauty is tailored to provide a seamless, premium shopping
              experience—from carefully curated products to attentive service and fast delivery.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason) => (
              <motion.div
                key={reason}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
                className="rounded-[28px] border border-ink/10 bg-[#111111]/3 p-6"
              >
                <p className="text-sm text-ink/80">{reason}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#111111] text-white py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,215,0,0.08),_transparent_35%)]" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="mx-auto max-w-2xl space-y-6"
          >
            <span className="text-sm uppercase tracking-[0.3em] text-amber-200/80">Ready to elevate your beauty routine?</span>
            <h2 className="font-display text-4xl sm:text-5xl text-white">Discover premium beauty and wellness essentials designed to help you feel your best.</h2>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <a
                href="/shop"
                className="inline-flex items-center justify-center rounded-full bg-amber-300 px-8 py-3 text-sm font-semibold text-black shadow-soft transition hover:bg-amber-200"
              >
                Shop Now
                <ArrowRight size={18} className="ml-2" />
              </a>
              <a
                href="/categories"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Explore Collections
                <ArrowRight size={18} className="ml-2" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
