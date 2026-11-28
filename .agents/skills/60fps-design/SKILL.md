---
name: 60fps-design
description: Implement buttery-smooth 60-120 FPS web animations, micro-interactions, gesture physics, and hardware-accelerated transitions inspired by 60fps.design curation.
---

# 60fps.design Animation & Interaction Skill

Inspired by [60fps.design](https://60fps.design), this skill focuses on crafting ultra-fluid, buttery-smooth 60 to 120 FPS animations, mobile/web micro-interactions, and physics-driven UI gestures that feel responsive and tangible.

## When to Use

- Implementing high-performance UI interactions that must run at 60-120 FPS without dropped frames.
- Designing tactile button presses, floating cards, gesture drags, and sheet dismissals.
- Creating momentum scrolling, rubber-band overscroll effects, and spring-based drawer animations.
- Eliminating layout jank, browser re-paints, and stutter during scroll and gesture events.

## The 60 FPS Performance Golden Rules

1. **Composite Thread Exclusivity**:
   - ONLY animate `transform` (`translate3d`, `scale`, `rotate`) and `opacity`.
   - NEVER animate properties that trigger Layout (Reflow) or Paint: `width`, `height`, `top`, `left`, `margin`, `padding`, `border-width`, `box-shadow`.
2. **Promote to GPU Layer Consciously**:
   - Use `will-change: transform` or `transform: translateZ(0)` only on actively animating elements; avoid applying it globally.
3. **Hardware-Accelerated Springs**:
   - Use Framer Motion or Motion One springs instead of linear/ease-in-out CSS curves for physical realism.

## Core Interaction Patterns & Recipes

### 1. Tactile Spring Button (Instant Haptic-like Feedback)
A button that immediately compresses upon click/touch with zero delay and springs back with velocity:
```tsx
import { motion } from "framer-motion";

export function SpringButton({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.94 }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 25,
        mass: 0.5,
      }}
      onClick={onClick}
      className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-md will-change-transform select-none"
    >
      {children}
    </motion.button>
  );
}
```

### 2. Velocity-Aware Swipeable Drawer / Bottom Sheet
Calculates velocity on drag release: if flicked fast or dragged past 40%, it closes smoothly; otherwise, it snaps back into place:
```tsx
import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";

export function SwipeableSheet({ isOpen, onClose, children }: { isOpen: boolean; onClose: () => void; children: React.ReactNode }) {
  const y = useMotionValue(0);

  const handleDragEnd = (_: any, info: PanInfo) => {
    // If dragged down by 150px or flicked with velocity > 500, close it
    if (info.offset.y > 150 || info.velocity.y > 500) {
      onClose();
    }
  };

  return (
    <motion.div
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 0.7 }}
      onDragEnd={handleDragEnd}
      style={{ y }}
      className="fixed bottom-0 inset-x-0 bg-card rounded-t-3xl p-6 shadow-2xl border-t z-50 touch-none"
    >
      {/* Pull bar indicator */}
      <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mb-6" />
      {children}
    </motion.div>
  );
}
```

### 3. Magnetic Hover Target
Pulls an element towards the mouse cursor within a defined perimeter:
```tsx
import { useRef, useState } from "react";
import { motion } from "framer-motion";

export function MagneticElement({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;

    // Dampen distance for subtle magnetic pull
    setPosition({ x: distanceX * 0.35, y: distanceY * 0.35 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 350, damping: 20, mass: 0.4 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}
```

## Spring Physics Cheat Sheet

| Feel | Stiffness | Damping | Mass | Ideal For |
| :--- | :--- | :--- | :--- | :--- |
| **Snappy / Tight** | 500 | 30 | 0.5 | Buttons, checkboxes, toggles, tab switches |
| **Organic / Fluid** | 300 | 25 | 1.0 | Modals, card expansions, dropdown menus |
| **Bouncy / Playful**| 400 | 14 | 0.8 | Notification badges, success confetti, reaction pills |
| **Heavy / Controlled**| 200 | 28 | 1.5 | Sheet dismissals, hero image parallax |

## Accessibility & Reduced Motion
Always verify user preferences:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```
