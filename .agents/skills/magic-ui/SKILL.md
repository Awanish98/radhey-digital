---
name: magic-ui
description: Implement premium animated UI components from Magic UI in React/Next.js applications, including Marquee, Bento Grid, Animated Beam, Border Beam, Meteors, Particles, Globe, Blur In, Text animations, and interactive landing page visual effects.
---

# Magic UI Skill

Magic UI is a curated collection of smooth, copy-paste animated components built for landing pages and modern web apps, powered by Tailwind CSS and Framer Motion.

## When to Use

- Designing high-converting landing pages, hero sections, and feature showcases.
- Adding engaging visual hooks: borders with traveling light beams, particle fields, animated bento grids, and smooth marquees.
- Elevating plain content with interactive elements: dock navigation, globe displays, dynamic orbiting icons, and interactive grid patterns.

## Installation & Prerequisites

Magic UI components require Tailwind CSS and Framer Motion:
```bash
npm install framer-motion clsx tailwind-merge
```

### Adding Components via CLI
```bash
npx shadcn@latest add "https://magicui.design/r/marquee"
npx shadcn@latest add "https://magicui.design/r/bento-grid"
npx shadcn@latest add "https://magicui.design/r/border-beam"
npx shadcn@latest add "https://magicui.design/r/meteors"
npx shadcn@latest add "https://magicui.design/r/particles"
npx shadcn@latest add "https://magicui.design/r/animated-beam"
npx shadcn@latest add "https://magicui.design/r/number-ticker"
```

## Core Components & Implementation Patterns

### 1. Marquee (Infinite Seamless Carousel)
Ideal for client logos, reviews, and tech stacks:
```tsx
import Marquee from "@/components/magicui/marquee";

export function SocialProof() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-lg">
      <Marquee pauseOnHover className="[--duration:20s]">
        {reviews.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-background" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-background" />
    </div>
  );
}
```

### 2. Bento Grid
Structured, modern modular feature showcase:
```tsx
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";

export function Features() {
  return (
    <BentoGrid className="lg:grid-rows-3">
      {features.map((feature) => (
        <BentoCard key={feature.name} {...feature} />
      ))}
    </BentoGrid>
  );
}
```

### 3. Border Beam (Subtle Glow on Cards/Modals)
Adds a moving laser glow along the perimeter of cards:
```tsx
import { BorderBeam } from "@/components/magicui/border-beam";

export function FeatureCard() {
  return (
    <div className="relative rounded-xl border bg-card p-6 shadow-sm overflow-hidden">
      <h3>High Performance</h3>
      <p>Lightning-fast speeds guaranteed.</p>
      <BorderBeam size={250} duration={12} delay={9} colorFrom="#3b82f6" colorTo="#8b5cf6" />
    </div>
  );
}
```

### 4. Particles / Meteors Background
Engaging atmospheric effects for hero banners:
```tsx
import Particles from "@/components/magicui/particles";
import Meteors from "@/components/magicui/meteors";

export function HeroBanner() {
  return (
    <div className="relative flex h-[500px] w-full flex-col items-center justify-center overflow-hidden rounded-lg border bg-background">
      <Particles className="absolute inset-0" quantity={100} ease={80} color="#3b82f6" refresh />
      <h1 className="z-10 text-5xl font-bold tracking-tight">Scale Your Business</h1>
    </div>
  );
}
```

### 5. Animated Beam
Visualizes connections and data flows between components or services.

## Best Practices

1. **Performance First**: Limit heavy canvas effects (`Particles`, `Globe`) to one active instance per view.
2. **Accessible Motion**: Respect `prefers-reduced-motion` using Tailwind and Framer Motion motion safe classes (`motion-safe:` / `useReducedMotion`).
3. **Contrast & Fallbacks**: Ensure content inside animated containers remains readable even if animation scripts are deferred.
