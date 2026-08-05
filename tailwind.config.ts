import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
      },
    },
    extend: {
      colors: {
        background: "#FFFFFF",
        cream: "#FFF8F1",
        ink: {
          DEFAULT: "#0B0B0C",
          soft: "#3A3A3C",
          muted: "#6B6B6E",
        },
        primary: {
          DEFAULT: "#FF8A00",
          50: "#FFF4E5",
          100: "#FFE7CC",
          200: "#FFCE99",
          300: "#FFB566",
          400: "#FF9D33",
          500: "#FF8A00",
          600: "#E67A00",
          700: "#B35E00",
          800: "#804300",
          900: "#4D2800",
        },
        trust: {
          DEFAULT: "#2FAE66",
          light: "#E7F7EE",
          dark: "#1F8A4F",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 8px rgba(11,11,12,0.04), 0 8px 24px rgba(11,11,12,0.06)",
        premium:
          "0 4px 16px rgba(255,138,0,0.08), 0 16px 48px rgba(11,11,12,0.08)",
        card: "0 1px 2px rgba(11,11,12,0.04), 0 12px 32px -8px rgba(11,11,12,0.10)",
        glow: "0 0 0 1px rgba(255,138,0,0.15), 0 8px 30px rgba(255,138,0,0.25)",
      },
      borderRadius: {
        xl2: "1.25rem",
        "3xl": "1.75rem",
        "4xl": "2.25rem",
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "spin-slow": "spin 10s linear infinite",
        ripple: "ripple 0.6s linear",
        marquee: "marquee 32s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(1deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        ripple: {
          "0%": { transform: "scale(0)", opacity: "0.45" },
          "100%": { transform: "scale(2.5)", opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};

export default config;
