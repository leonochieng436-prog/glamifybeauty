import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});



export const metadata: Metadata = {
  metadataBase: new URL("https://www.glamifybeauty.co.ke"),

  title: {
    default: "Glamify Beauty Kenya | Skincare, Cosmetics & Beauty Products",
    template: "%s | Glamify Beauty Kenya",
  },

  description:
    "Shop authentic skincare, cosmetics, haircare, fragrances and wellness products in Kenya. Discover trusted beauty products at Glamify Beauty with delivery across Kenya.",

  keywords: [
    "beauty shop Kenya",
    "beauty products Kenya",
    "skincare Kenya",
    "skincare products Kenya",
    "cosmetics Kenya",
    "makeup Kenya",
    "haircare products Kenya",
    "beauty products Nairobi",
    "skincare Nairobi",
    "authentic skincare Kenya",
    "Korean skincare Kenya",
    "fragrances Kenya",
    "wellness products Kenya",
    "Glamify Beauty",
  ],

  authors: [
    {
      name: "Glamify Beauty",
    },
  ],

  creator: "Glamify Beauty",
  publisher: "Glamify Beauty",

  alternates: {
    canonical: "https://www.glamifybeauty.co.ke",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "https://www.glamifybeauty.co.ke",
    siteName: "Glamify Beauty Kenya",

    title:
      "Glamify Beauty Kenya | Authentic Skincare, Cosmetics & Beauty Products",

    description:
      "Shop authentic skincare, cosmetics, haircare, fragrances and wellness products in Kenya. Quality beauty essentials delivered across Kenya.",

    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Glamify Beauty Kenya - Skincare, Cosmetics and Beauty Products",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Glamify Beauty Kenya | Skincare, Cosmetics & Beauty Products",
    description:
      "Shop authentic skincare, cosmetics, haircare, fragrances and wellness products in Kenya. Delivery available across Kenya.",
    images: ["/images/og-image.jpg"],
  },

  category: "Beauty & Cosmetics",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
