---
name: recent-design
description: Implement cutting-edge modern web design trends, neo-minimalism, editorial typography, subtle noise textures, micro-borders, and futuristic UI patterns inspired by recent.design.
---

# Recent Design (`recent.design`) Skill

Inspired by the fresh launches and vanguard products curated on [recent.design](https://recent.design), this skill captures the modern design language seen across award-winning contemporary web startups (Linear, Vercel, Raycast, Cron, Supabase).

## When to Use

- Creating high-end, futuristic websites that avoid generic template looks.
- Implementing dark-mode ambient glows, 1px micro-borders, and glassmorphic HUD overlays.
- Pairing editorial typography (high-character serif display + technical geometric sans/mono).
- Adding subtle grain textures, corner grid brackets, and technical design details.

## The Modern Visual Signature

1. **Obsidian / Dark Slate Canvas**:
   - Backgrounds: `#09090b` (zinc-950) or `#030712` (gray-950) rather than pure `#000000`.
   - Structural Cards: `#121215` with `border border-white/[0.08]`.
2. **Micro-Borders & Inner Lighting**:
   - `border border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]` creates refined tactile bevels.
3. **Editorial Typography Pairing**:
   - Display/Hero: An expressive italic or high-contrast serif (e.g., *Instrument Serif*, *Newsreader*) for emotional resonance.
   - UI/Labels: Ultra-clean technical sans (e.g., *Geist*, *Inter*) + monospace numbers.
4. **Subtle Grain & Ambient Lighting**:
   - Radial gradients blurred 100-140px combined with a 2-4% opacity SVG noise texture overlay.

## Core Component Patterns

### 1. High-End SaaS Feature Card with Inner Glow
```tsx
export function ModernCard({ title, description, badge }: { title: string; description: string; badge: string }) {
  return (
    <div className="relative group rounded-2xl border border-white/[0.08] bg-zinc-950/70 backdrop-blur-xl p-8 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:border-white/[0.18] transition-all duration-300">
      {/* Top subtle light accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Technical corner brackets */}
      <span className="absolute top-2 left-2 size-2 border-t border-l border-white/20" />
      <span className="absolute top-2 right-2 size-2 border-t border-r border-white/20" />
      <span className="absolute bottom-2 left-2 size-2 border-b border-l border-white/20" />
      <span className="absolute bottom-2 right-2 size-2 border-b border-r border-white/20" />

      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] font-mono tracking-wider uppercase text-zinc-400 bg-white/[0.05] px-2.5 py-1 rounded-md border border-white/[0.05]">
          {badge}
        </span>
      </div>

      <h3 className="text-xl font-semibold tracking-tight text-white">{title}</h3>
      <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{description}</p>
    </div>
  );
}
```

### 2. Floating Bottom HUD / Navigation Dock
```tsx
import Link from "next/link";
import { Home, Compass, Layers, Sparkles, Command } from "lucide-react";

export function FloatingDockNav() {
  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 p-2 rounded-full border border-white/[0.1] bg-black/60 backdrop-blur-2xl shadow-2xl">
      <Link href="/" className="p-2.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors">
        <Home className="size-4" />
      </Link>
      <Link href="/explore" className="p-2.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors">
        <Compass className="size-4" />
      </Link>
      <Link href="/projects" className="p-2.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors">
        <Layers className="size-4" />
      </Link>
      <div className="h-4 w-[1px] bg-white/[0.12] mx-1" />
      <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-xs font-mono text-zinc-300 transition-colors">
        <Command className="size-3" />
        <span>K</span>
      </button>
    </nav>
  );
}
```

### 3. Noise Texture Overlay Generator
Adds authentic analog grain to digital gradients:
```css
.noise-overlay {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.035'/%3E%3C/svg%3E");
}
```

## Aesthetic Guidelines
- **Avoid Over-Decoration**: Every technical bracket, micro-border, or badge should enhance structure or clarity, not distract.
- **Strict Color Discipline**: 90% monochrome (zinc/slate/white), with one single accent hue (emerald, indigo, or violet) used exclusively for interactive focal points.
- **Crisp Typography**: Never use font weights below 400 on dark backgrounds to prevent text fringing.
