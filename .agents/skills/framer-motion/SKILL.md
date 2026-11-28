---
name: framer-motion
description: Master Framer Motion and Motion for declarative animations in React, including gesture animations (hover, tap, drag), layout animations, AnimatePresence page/modal transitions, scroll-driven animations (useScroll, useTransform), spring physics, and performance optimization.
---

# Framer Motion / Motion Skill

Framer Motion is the production-ready motion library for React that powers smooth animations, physics-based springs, complex gestures, and layout morphing.

## When to Use

- Animating page transitions, modals, dropdowns, and expanding accordions.
- Creating interactive micro-interactions on hover, click, drag, and focus.
- Building scroll-driven timelines, parallax effects, and progress bars.
- Morphing layouts seamlessly across component states using `layoutId`.

## Installation & Setup

```bash
npm install framer-motion
# or using the modern unified Motion package:
npm install motion
```

## Core Animation Patterns

### 1. Basic Transitions & Variants
Clean separation of animation logic using variants:
```tsx
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
};

export function FeatureList({ items }) {
  return (
    <motion.ul variants={containerVariants} initial="hidden" animate="visible" className="space-y-4">
      {items.map((item) => (
        <motion.li key={item.id} variants={itemVariants} className="p-4 bg-card rounded-lg shadow-sm">
          {item.title}
        </motion.li>
      ))}
    </motion.ul>
  );
}
```

### 2. AnimatePresence (Mount & Unmount Transitions)
Essential for modals, banners, and tab content:
```tsx
import { AnimatePresence, motion } from "framer-motion";

export function NotificationBanner({ isVisible, message, onClose }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed top-4 right-4 z-50 p-4 bg-primary text-primary-foreground rounded-xl shadow-lg"
        >
          <span>{message}</span>
          <button onClick={onClose} className="ml-4 font-bold">✕</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

### 3. Layout Animations & `layoutId` (Shared Element Transitions)
Smooth sliding pill navigation indicator:
```tsx
import { useState } from "react";
import { motion } from "framer-motion";

const tabs = ["Overview", "Features", "Pricing", "Support"];

export function TabNav() {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <div className="flex gap-2 p-1 bg-muted rounded-full">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className="relative px-4 py-2 text-sm font-medium rounded-full transition-colors"
        >
          {activeTab === tab && (
            <motion.div
              layoutId="activeTabPill"
              className="absolute inset-0 bg-background rounded-full shadow-sm"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className={`relative z-10 ${activeTab === tab ? "text-foreground" : "text-muted-foreground"}`}>
            {tab}
          </span>
        </button>
      ))}
    </div>
  );
}
```

### 4. Scroll-Driven Animations (`useScroll`, `useTransform`)
```tsx
import { motion, useScroll, useTransform } from "framer-motion";

export function ScrollProgressHero() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="h-screen relative overflow-hidden">
      {/* Scroll indicator bar */}
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50" />
      
      <motion.div style={{ scale, opacity }} className="h-full flex items-center justify-center">
        <h1 className="text-6xl font-black">Scroll to Explore</h1>
      </motion.div>
    </div>
  );
}
```

## Performance & Accessibility Checklist

1. **Hardware Acceleration**: Only animate `transform` (`x`, `y`, `scale`, `rotate`) and `opacity`. Avoid animating `width`, `height`, `top`, or `margin` to prevent costly reflows.
2. **Spring Physics Tuning**:
   - Subtle UI buttons: `{ type: "spring", stiffness: 400, damping: 30 }`
   - Bouncy playful badges: `{ type: "spring", stiffness: 300, damping: 15 }`
3. **Reduced Motion**: Respect user preferences using `useReducedMotion()`:
   ```tsx
   import { useReducedMotion } from "framer-motion";
   const shouldReduceMotion = useReducedMotion();
   const animate = shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 };
   ```
