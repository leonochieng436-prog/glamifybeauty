import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        paper: "#FFFFFF",
        blush: "#F8D7E7",
        "rose-gold": "#E8B4C7",
        "rose-gold-dark": "#C98BA3",
        haze: "#F7F7F7",
        charcoal: "#141414",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-inter)", "Helvetica", "Arial", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
        xl3: "1.75rem",
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(0,0,0,0.12)",
        glow: "0 8px 30px -8px rgba(232,180,199,0.55)",
      },
      backgroundImage: {
        "rose-gradient": "linear-gradient(135deg, #F8D7E7 0%, #E8B4C7 100%)",
        "ink-gradient": "linear-gradient(180deg, #000000 0%, #141414 100%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
