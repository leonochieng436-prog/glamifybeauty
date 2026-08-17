"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
} from "lucide-react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (data.success) {
        alert("✅ Message sent successfully!");

        setForm({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-14">
      <div>
        <h1 className="font-display text-4xl mb-4">
          Get In Touch
        </h1>

        <p className="text-ink/60 mb-8">
          Have a question about an order, a product,
          or just want beauty advice? Reach out —
          we&apos;re happy to help.
        </p>

        <div className="space-y-5">
          {[
            {
              icon: Phone,
              label: "Call or WhatsApp",
              value: "+254 738 783 355",
            },
            {
              icon: Mail,
              label: "Email",
              value: "glamifybeauty@gmail.com",
            },
            {
              icon: MapPin,
              label: "Showroom",
              value: "Nairobi, Kenya",
            },
            {
              icon: MessageCircle,
              label: "Support Hours",
              value: "Mon – Sat, 7:30am – 7:00pm",
            },
          ].map((c) => (
            <div
              key={c.label}
              className="flex items-center gap-4"
            >
              <div className="w-11 h-11 rounded-full bg-blush grid place-items-center">
                <c.icon size={17} />
              </div>

              <div>
                <p className="text-xs text-ink/40">
                  {c.label}
                </p>

                <p className="text-sm font-medium">
                  {c.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-haze rounded-xl3 p-8 space-y-4"
      >
        <input
          className="input"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          className="input"
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          className="input"
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          required
        />

        <textarea
          className="input"
          name="message"
          rows={5}
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-ink text-paper rounded-full py-3.5 hover:bg-rose-gold-dark transition-colors disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
}