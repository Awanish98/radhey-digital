import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1360px",
      },
    },
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#080D0B",
          50: "#1A2621",
          100: "#141F1A",
          200: "#0F1814",
          300: "#0B120F",
          900: "#080D0B",
          950: "#040706",
        },
        emerald: {
          DEFAULT: "#10B981",
          dark: "#071D17",
          subtle: "#0D2C24",
          glow: "#10B98133",
        },
        mint: {
          DEFAULT: "#34D399",
          soft: "#6EE7B7",
          accent: "#A7F3D0",
        },
        surface: {
          DEFAULT: "#0D1612",
          elevated: "#121E19",
          card: "#0F1A15",
          border: "#182821",
          highlight: "#22392F",
        },
        text: {
          primary: "#FFFFFF",
          muted: "#CBD5E1",
          dim: "#94A3B8",
        },
        amber: {
          DEFAULT: "#F59E0B",
          light: "#FBBF24",
          glow: "rgba(245, 158, 11, 0.25)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-noto-devanagari)", "system-ui", "sans-serif"],
        devanagari: ["var(--font-noto-devanagari)", "var(--font-inter)", "sans-serif"],
      },
      animation: {
        "pulse-subtle": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
