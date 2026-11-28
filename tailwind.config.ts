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
          DEFAULT: "rgb(var(--color-obsidian-bg) / <alpha-value>)",
          50: "rgb(var(--color-obsidian-50) / <alpha-value>)",
          100: "rgb(var(--color-obsidian-100) / <alpha-value>)",
          200: "rgb(var(--color-obsidian-200) / <alpha-value>)",
          300: "rgb(var(--color-obsidian-300) / <alpha-value>)",
          900: "rgb(var(--color-obsidian-900) / <alpha-value>)",
          950: "rgb(var(--color-obsidian-950) / <alpha-value>)",
        },
        emerald: {
          DEFAULT: "rgb(var(--color-emerald) / <alpha-value>)",
          dark: "rgb(var(--color-emerald-dark) / <alpha-value>)",
          subtle: "rgb(var(--color-emerald-subtle) / <alpha-value>)",
          glow: "rgba(var(--color-emerald) / 0.22)",
        },
        mint: {
          DEFAULT: "rgb(var(--color-mint) / <alpha-value>)",
          soft: "rgb(var(--color-mint-soft) / <alpha-value>)",
          accent: "rgb(var(--color-mint-accent) / <alpha-value>)",
        },
        surface: {
          DEFAULT: "rgb(var(--color-surface) / <alpha-value>)",
          elevated: "rgb(var(--color-surface-elevated) / <alpha-value>)",
          card: "rgb(var(--color-surface-card) / <alpha-value>)",
          border: "rgb(var(--color-surface-border) / <alpha-value>)",
          highlight: "rgb(var(--color-surface-highlight) / <alpha-value>)",
        },
        text: {
          primary: "rgb(var(--color-text-primary) / <alpha-value>)",
          muted: "rgb(var(--color-text-muted) / <alpha-value>)",
          dim: "rgb(var(--color-text-dim) / <alpha-value>)",
        },
        amber: {
          DEFAULT: "rgb(var(--color-amber) / <alpha-value>)",
          light: "rgb(var(--color-amber-light) / <alpha-value>)",
          glow: "rgba(var(--color-amber) / 0.25)",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "var(--font-noto-devanagari)",
          "'Nirmala UI'",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        devanagari: [
          "var(--font-noto-devanagari)",
          "'Nirmala UI'",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        "card-elevated": "var(--card-elevated-shadow)",
      },
      animation: {
        "pulse-subtle": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 2.5s linear infinite",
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
