---
name: react-bits
description: Implement advanced interactive React components and creative web animations from React Bits, including text animations (SplitText, BlurText, ShinyText, DecryptedText), interactive elements (Magnet, Spotlight, SplashCursor, PixelCard, Aurora, GooeyNav, InfiniteScroll), and experimental UI effects.
---

# React Bits Skill

React Bits is a collection of production-ready, highly interactive creative React components, animation effects, and micro-interactions that make websites memorable and distinct.

## When to Use

- Enhancing typography with cinematic reveal effects (SplitText, DecryptedText, ShinyText, BlurText).
- Creating tactile micro-interactions on buttons, cards, and cursors (Magnet, Spotlight, ClickSpark).
- Implementing creative backgrounds (Aurora, Hyperspeed, PixelCard, Squares, Particles).
- Making user interfaces feel playful, polished, and responsive to user movement.

## Core Component Patterns

### 1. SplitText (Cinematic Typography Reveal)
Animates text character by character or word by word with spring physics:
```tsx
import SplitText from "@/components/react-bits/SplitText";

export function HeroHeading() {
  return (
    <SplitText
      text="Design That Converts."
      className="text-5xl font-extrabold tracking-tight"
      delay={50}
      animationFrom={{ opacity: 0, transform: 'translate3d(0,40px,0)' }}
      animationTo={{ opacity: 1, transform: 'translate3d(0,0,0)' }}
      easing="easeOutCubic"
      threshold={0.2}
      rootMargin="-50px"
    />
  );
}
```

### 2. DecryptedText (Cyberpunk / Terminal Decode)
Scrambles random characters before revealing the target text upon hover or view:
```tsx
import DecryptedText from "@/components/react-bits/DecryptedText";

export function SecurityBanner() {
  return (
    <DecryptedText
      text="End-to-End Encrypted Architecture"
      speed={60}
      maxIterations={15}
      characters="ABCD1234!@#$%"
      className="text-lg font-mono text-emerald-400"
      parentClassName="p-2 bg-black rounded"
      revealDirection="start"
    />
  );
}
```

### 3. Magnet (Physical Button Attraction)
Pulls interactive elements towards the user cursor when nearby:
```tsx
import Magnet from "@/components/react-bits/Magnet";

export function MagneticCTA() {
  return (
    <Magnet padding={50} disabled={false} magnetStrength={3}>
      <button className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold shadow-lg hover:scale-105 transition-transform">
        Get Started Today
      </button>
    </Magnet>
  );
}
```

### 4. Spotlight Card
Reveals a radial gradient spotlight that follows the user's cursor inside card boundaries:
```tsx
import SpotlightCard from "@/components/react-bits/SpotlightCard";

export function PricingCard() {
  return (
    <SpotlightCard className="custom-spotlight-card border rounded-2xl p-8 bg-neutral-900" spotlightColor="rgba(59, 130, 246, 0.25)">
      <h3 className="text-xl font-bold text-white">Pro Tier</h3>
      <p className="text-gray-400 mt-2">Unlimited power and speed.</p>
    </SpotlightCard>
  );
}
```

### 5. ShinyText
Subtle moving light reflection across text, perfect for status badges and highlights:
```tsx
import ShinyText from "@/components/react-bits/ShinyText";

export function NewBadge() {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border bg-neutral-950 text-xs">
      <ShinyText text="✨ Introducing Version 2.0" disabled={false} speed={3} className="font-medium" />
    </div>
  );
}
```

## Performance & Accessibility Guidelines

1. **Disable on Mobile**: Disable heavy mousemove/cursor tracking effects (`Magnet`, `SplashCursor`) on touch devices using `window.matchMedia('(pointer: coarse)')`.
2. **Respect `prefers-reduced-motion`**:
   ```typescript
   const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   if (prefersReducedMotion) return <span>{text}</span>;
   ```
3. **Canvas Cleanup**: Always remove event listeners and cancel `requestAnimationFrame` IDs during React cleanup in `useEffect`.
