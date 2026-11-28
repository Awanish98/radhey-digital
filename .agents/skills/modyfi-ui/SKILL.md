---
name: modyfi-ui
description: Implement generative UI, procedural vector graphics, interactive canvas shaders, animated SVG paths, and creative design tool workflows inspired by Modyfi.
---

# Modyfi UI (`modyfi`) Generative & Creative Design Skill

Inspired by the browser-based vector and AI design tool [Modyfi](https://modyfi.com), this skill equips the agent with procedural vector graphics techniques, dynamic SVG filter pipelines, animated path morphing, and generative canvas effects.

## When to Use

- Creating procedural graphic backgrounds (flowing vector waves, dynamic gradient meshes, generative grids).
- Designing interactive SVG filters (duotone, turbulence distortion, displacement maps).
- Animating SVG paths and vector illustrations (draw-on line effects, animated logos).
- Building creative canvas-based visualizers, interactive product customizers, or experimental UI layouts.

## Core Generative & Vector Patterns

### 1. Animated SVG Drawing / Line Art Path
Animates any SVG path as if it is being drawn in real time:
```tsx
import { motion } from "framer-motion";

export function VectorLineIllustration() {
  return (
    <svg viewBox="0 0 400 200" className="w-full max-w-lg mx-auto">
      <motion.path
        d="M 20 100 Q 100 20, 200 100 T 380 100"
        fill="none"
        stroke="url(#gradientStroke)"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
      />
      <defs>
        <linearGradient id="gradientStroke" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#c084fc" />
        </linearGradient>
      </defs>
    </svg>
  );
}
```

### 2. Fluid Animated Gradient Mesh (CSS / Canvas)
Creates a moving, organic multi-color background without heavy 3D engine overhead:
```tsx
export function GradientMeshBackground() {
  return (
    <div className="relative w-full h-[500px] overflow-hidden bg-neutral-950 flex items-center justify-center">
      {/* Orb 1: Cyan */}
      <div className="absolute -top-10 -left-10 w-96 h-96 bg-cyan-500/30 rounded-full blur-[100px] animate-pulse" />
      {/* Orb 2: Purple */}
      <div className="absolute top-1/3 -right-20 w-[450px] h-[450px] bg-purple-600/25 rounded-full blur-[120px] animate-bounce [animation-duration:8s]" />
      {/* Orb 3: Indigo Center */}
      <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-indigo-500/25 rounded-full blur-[110px]" />

      <div className="relative z-10 text-center max-w-xl px-4">
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">Procedural Visuals</h2>
        <p className="text-neutral-400 mt-4 text-sm">Lightweight, fluid, and hardware-accelerated ambient gradients.</p>
      </div>
    </div>
  );
}
```

### 3. Dynamic Procedural SVG Filter Pipeline (Distortion / Glass Warp)
```html
<svg class="hidden">
  <defs>
    <filter id="liquidDisplacement">
      <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="2" result="turbulence" />
      <feDisplacementMap in2="turbulence" in="SourceGraphic" scale="15" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </defs>
</svg>
```
Applied via CSS:
```css
.distort-on-hover:hover {
  filter: url(#liquidDisplacement);
}
```

## Best Practices for Generative UI
1. **Lightweight Fallbacks**: Always ensure static CSS gradient fallbacks exist before initializing WebGL or Canvas pipelines.
2. **Device Detection**: Scale down canvas particle counts by 50% on mobile or low-power devices.
3. **Layer Caching**: Use `<svg>` definitions (`<defs>`) to reuse complex gradient and filter paths rather than redefining them per node.
