---
name: aceternity-ui
description: Implement Aceternity UI modern visual sections, effects, and 3D interactions in React/Next.js, including 3D Card, Hero Parallax, Background Beams, Lamp Effect, Tracing Beam, Sparkles Core, Canvas Reveal, Floating Navbar, and Mac Book Scroll.
---

# Aceternity UI Skill

Aceternity UI provides trending, futuristic, and highly polished visual sections and interactive effects for React and Next.js applications, powered by Tailwind CSS, Framer Motion, and Three.js/Canvas.

## When to Use

- Crafting modern hero sections that capture immediate user attention.
- Creating 3D perspective card hover effects, glowing borders, and particle sparkles.
- Building interactive product demonstrations, background lamps, and tracing beam scroll guides.
- Creating SaaS landing pages that stand out visually with sleek dark-mode aesthetics.

## Installation & Setup

Aceternity UI components rely on Tailwind CSS, Framer Motion, and utility helper libraries:
```bash
npm install framer-motion clsx tailwind-merge canvas-confetti
npm install @types/canvas-confetti --save-dev
```

### Tailwind Custom Utilities
Ensure your `tailwind.config.js` or `globals.css` supports CSS variable color flattening and keyframe animations:
```javascript
// Function to add CSS variables for all Tailwind colors
const defaultTheme = require("tailwindcss/defaultTheme");
const colors = require("tailwindcss/colors");
const { default: flattenColorPalette } = require("tailwindcss/lib/util/flattenColorPalette");

module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      animation: {
        "meteor-effect": "meteor 5s linear infinite",
        shimmer: "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [addVariablesForColors],
};

function addVariablesForColors({ addBase, theme }) {
  let allColors = flattenColorPalette(theme("colors"));
  let newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
  );
  addBase({ ":root": newVars });
}
```

## Core Components & Implementation Patterns

### 1. 3D Card Effect
Creates realistic depth and mouse-tracking 3D tilt on card elements:
```tsx
"use client";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import Link from "next/link";

export function ThreeDCardDemo() {
  return (
    <CardContainer className="inter-var">
      <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6 border">
        <CardItem translateZ="50" className="text-xl font-bold text-neutral-600 dark:text-white">
          AI-Powered Workflow
        </CardItem>
        <CardItem as="p" translateZ="60" className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300">
          Hover over this card to release the 3D perspective layers.
        </CardItem>
        <CardItem translateZ="100" className="w-full mt-4">
          <img src="/mockup.png" className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl" alt="thumbnail" />
        </CardItem>
      </CardBody>
    </CardContainer>
  );
}
```

### 2. Lamp Effect (Hero Spotlight)
A focal lighting effect for hero headings:
```tsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { LampContainer } from "@/components/ui/lamp";

export function LampHero() {
  return (
    <LampContainer>
      <motion.h1
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
        className="mt-8 bg-gradient-to-br from-slate-300 to-slate-500 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl"
      >
        Build lamps the right way
      </motion.h1>
    </LampContainer>
  );
}
```

### 3. Background Beams & Sparkles Core
Creates dynamic cosmic particle streams and illuminated ray backgrounds behind content:
- Use `BackgroundBeams` for high-tech SaaS login and hero banners.
- Use `SparklesCore` for subtle, glittering particle skies.

### 4. Tracing Beam
Draws an SVG glowing line that follows the viewport scroll progress through article or timeline sections.

## Design Rules for Aceternity UI

1. **Balance & Restraint**: Avoid stacking more than one dominant effect (e.g., do not combine Lamp + Meteors + Background Beams in the same view). Let one hero effect shine.
2. **Mobile Optimization**: Turn off or reduce 3D tilt tracking (`onMouseMove`) on touch devices to conserve battery and maintain 60 FPS scrolling.
3. **Typography Contrast**: When using dark backgrounds and gradient text, always ensure sufficient contrast against dark surfaces.
