"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "Are all products on Glamify Beauty authentic?", a: "Yes. Every product is sourced directly from verified brands and distributors. We do not sell counterfeit or expired goods." },
  { q: "How fast is delivery within Nairobi?", a: "Most Nairobi orders placed before 2pm are delivered the same day. Orders outside Nairobi typically arrive within 1-3 business days." },
  { q: "What payment methods do you accept?", a: "We accept M-Pesa via STK push, and you can also place and confirm your order directly over WhatsApp." },
  { q: "Can I return a product?", a: "Yes, unopened products can be returned within 7 days of delivery. Contact our support team to arrange a pickup." },
  { q: "Do you ship outside Kenya?", a: "Currently we deliver across Kenya only. We&apos;re working on expanding to the wider East Africa region." },
];

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-display text-4xl mb-10 text-center">Frequently Asked Questions</h1>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <div key={f.q} className="border border-black/10 rounded-xl2 overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between p-5 text-left"
            >
              <span className="font-medium text-sm md:text-base">{f.q}</span>
              <ChevronDown size={18} className={`shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && <p className="px-5 pb-5 text-sm text-ink/60 leading-relaxed">{f.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
