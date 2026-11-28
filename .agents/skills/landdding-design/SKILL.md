---
name: landdding-design
description: Architecture, layout principles, and component recipes for high-converting landing pages inspired by landdding.com curation across Webflow, Framer, and custom code.
---

# Landdding (`landdding.com`) Landing Page Design Skill

Inspired by the curated showcase on [landdding.com](https://landdding.com), this skill captures the structural formulas, visual hierarchy, and component blueprints that make modern SaaS, agency, and e-commerce landing pages convert visitors into customers.

## When to Use

- Structuring brand-new landing pages from scratch with high-converting section flows.
- Designing hero sections that pass the "3-Second Clarity Test".
- Building engaging feature showcases: Bento grids, alternating story rows, and interactive tabs.
- Designing transparent pricing tiers, social proof walls, and conversion pre-footer banners.

## The High-Converting Landing Page Anatomy

Every top-tier landing page follows a battle-tested visual rhythm:

```
1. Announcement Pill: "✨ Version 2.0 is live — See what's new →"
2. Hero Section: Primary Value Headline + Outcome Subhead + Dual CTAs + Social Proof Badge
3. Visual Anchor / Product Preview: Interactive app mockup, 3D card, or video preview
4. Social Proof Logo Marquee: "Trusted by fast-growing teams at Stripe, Vercel, Supabase..."
5. Problem vs Solution: Agitate the friction of existing methods -> Introduce your solution
6. Modular Bento Grid: Highlight core superpowers with interactive cards
7. Deep-Dive Feature Rows: Alternating visual + text explaining detailed workflows
8. Social Proof Wall ("Wall of Love"): Testimonial cards with real faces, handles, and quotes
9. Transparent Pricing Table: Monthly/Annual billing toggle + feature checklists
10. Objection-Buster FAQ: Accordion handling the top 5 buying hesitations
11. Final High-Contrast CTA: Bold pre-footer banner driving action
```

## Core Landing Page Recipes

### 1. High-Converting Hero Section
```tsx
import Link from "next/link";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";

export function LandddingHero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-20 md:pt-32 md:pb-28">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-primary/20 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
        {/* 1. Announcement Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-xs font-medium text-primary mb-6">
          <span className="size-2 rounded-full bg-primary animate-pulse" />
          <span>Announcing Next Gen Engine 3.0</span>
          <ArrowRight className="size-3.5" />
        </div>

        {/* 2. Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground max-w-4xl mx-auto leading-[1.1]">
          Turn your ideas into <span className="bg-gradient-to-r from-primary to-indigo-500 bg-clip-text text-transparent">revenue</span> in minutes.
        </h1>

        {/* 3. Subheadline */}
        <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          The all-in-one platform built for modern creators and teams. Eliminate fragmented tools and ship high-converting digital experiences faster.
        </p>

        {/* 4. Dual CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:opacity-95 transition-all text-sm flex items-center justify-center gap-2 group"
          >
            <span>Start Free 14-Day Trial</span>
            <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/demo"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl border border-input bg-background/80 hover:bg-muted font-medium text-sm transition-colors text-foreground"
          >
            Watch 2-Min Demo
          </Link>
        </div>

        {/* 5. Trust Signals */}
        <div className="mt-10 flex items-center justify-center gap-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="size-4 text-emerald-500" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="size-3.5 fill-current" />
              ))}
            </div>
            <span>4.9/5 from 800+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}
```

### 2. The Bento Grid Feature Layout
Balances visual storytelling with structured information architecture:
- **Card 1 (Hero Card - Col 2x2)**: Interactive graphic or live code visualizer.
- **Card 2 (Speed/Metrics - Col 1x1)**: Real-time counter or gauge showing 10x gains.
- **Card 3 (Integration Ecosystem - Col 1x1)**: Icon cloud showing compatibility.
- **Card 4 (Security & Compliance - Col 2x1)**: End-to-end encryption badge and SOC2 stamp.

## Conversion Optimization Checklist
- [ ] Primary CTA stands out with high contrast (passes 60-30-10 color rule).
- [ ] Headline states the specific benefit/transformation, not just generic jargon.
- [ ] Mobile view collapses cleanly without horizontal overflow.
- [ ] Above-the-fold content loads in under 1.5 seconds.
- [ ] FAQ directly tackles pricing, cancellation, security, and migration fears.
