import { Truck, ShieldCheck, BadgeCheck, RotateCcw, Headset, MessageCircle } from "lucide-react";

const benefits = [
  { icon: Truck, title: "Free Delivery", desc: "On orders above Ksh 5,000" },
  { icon: ShieldCheck, title: "Secure Payments", desc: "M-Pesa & card protected checkout" },
  { icon: BadgeCheck, title: "100% Authentic", desc: "Sourced from verified brands" },
  { icon: RotateCcw, title: "Easy Returns", desc: "7-day hassle-free returns" },
  { icon: Headset, title: "24/7 Support", desc: "We&apos;re always here to help" },
  { icon: MessageCircle, title: "WhatsApp Ordering", desc: "Order in seconds, no app needed" },
];

export default function Benefits() {
  return (
    <section className="bg-blush/40">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
        {benefits.map((b) => (
          <div key={b.title} className="flex flex-col items-center text-center gap-3">
            <div className="w-14 h-14 rounded-full bg-paper shadow-soft grid place-items-center text-ink">
              <b.icon size={22} strokeWidth={1.5} />
            </div>
            <div>
              <p className="font-medium text-sm">{b.title}</p>
              <p className="text-xs text-ink/50 mt-0.5">{b.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
