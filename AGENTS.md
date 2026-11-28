# Antigravity Agent Guidelines & Tech Stack

This repository and environment are configured with an advanced, full-stack UI/UX, design system, component, motion, design-gallery, and zero-cost cloud architecture skill set.

## 🌟 The Core Stack & Skills Matrix

| Skill / Library | Purpose & Scope | Implementation Path |
| :--- | :--- | :--- |
| **UI/UX Design** | Complete UX research, user journeys, wireframing, and 8pt design systems | `.agents/skills/ui-ux-design` |
| **Magic UI** | Premium animated components (Bento grid, Marquee, Border Beam, Meteors, Particles) | `.agents/skills/magic-ui` |
| **React Bits** | Creative interactive animations (SplitText, DecryptedText, Magnet, Spotlight, Aurora) | `.agents/skills/react-bits` |
| **Aceternity UI** | High-impact visual sections (3D Card, Lamp effect, Hero Parallax, Background Beams) | `.agents/skills/aceternity-ui` |
| **shadcn/ui** | Production-ready, accessible UI primitives (Dialog, Form, Dropdown, Table, Sheet) | `.agents/skills/shadcn-ui` |
| **Framer Motion** | Physics-based spring animations, layout transitions, and scroll hooks | `.agents/skills/framer-motion` |
| **Tailwind CSS** | Mobile-first responsive styling, semantic tokens, dark mode, and container queries | `.agents/skills/tailwind-css` |
| **Lucide Icons** | Accessible, consistent, tree-shakeable SVG icons | `.agents/skills/lucide-icons` |
| **React Hook Form + Zod** | Type-safe form management, schema validation, honeypot spam protection | `.agents/skills/react-hook-form-zod` |
| **Technical SEO** | Next.js App Router metadata, JSON-LD Schema, Core Web Vitals, sitemaps, robots.txt | `.agents/skills/technical-seo` |
| **Accessibility (WCAG 2.2)** | WCAG 2.2 Level AA compliance, keyboard navigation, focus management, contrast | `.agents/skills/accessibility-wcag` |
| **Brand Identity** | Logo design principles, 60-30-10 color system, typography pairings, brand voice | `.agents/skills/brand-identity` |

### 🎨 Curated Design Galleries & Motion Intelligence

| Gallery / Pattern | Focus & Capabilities | Implementation Path |
| :--- | :--- | :--- |
| **60fps.design** | Buttery-smooth 60-120 FPS animations, composite-thread gestures, spring physics | `.agents/skills/60fps-design` |
| **motionin.design** | Tactile UI/UX motion design, morphing dynamic islands, orchestrated stagger | `.agents/skills/motionin-design` |
| **landdding.com** | High-converting landing page blueprints, hero sections, bento grids, social proofs | `.agents/skills/landdding-design` |
| **footer.design** | World-class footer archetypes, mega sitemaps, brand wordmarks, newsletter capture | `.agents/skills/footer-design` |
| **recent.design** | Cutting-edge vanguard UI, obsidian dark mode, 1px micro-borders, editorial typography | `.agents/skills/recent-design` |
| **Modyfi UI** | Generative UI, procedural vector paths, interactive SVG filters, dynamic gradient meshes | `.agents/skills/modyfi-ui` |

### ☁️ Zero-Cost Cloud & Developer Infrastructure

| Stack / Resource | Focus & Capabilities | Implementation Path |
| :--- | :--- | :--- |
| **free-for.dev** | $0/mo production blueprints, serverless databases, zero-cost auth, storage & APIs | `.agents/skills/free-for-dev` |

---

## 🛠️ Implementation Architecture & Conventions

### 1. Component Hierarchy
- Standard primitives belong in `components/ui/` (from `shadcn/ui`).
- Marketing and animated components belong in:
  - `components/magicui/` (Marquee, BentoGrid, BorderBeam)
  - `components/aceternity/` (3DCard, Lamp, HeroParallax)
  - `components/react-bits/` (SplitText, Magnet, SpotlightCard)
  - `components/sections/` (Landing hero, features, footer archetypes)

### 2. Styling Rules
- Use semantic color classes (`bg-primary`, `text-muted-foreground`, `border-border`) rather than hardcoded hex values.
- Respect the **60-30-10 color rule**: 60% neutral canvas, 30% structural surfaces/cards, 10% high-contrast brand accent.
- Always use `cn()` from `@/lib/utils` (`clsx` + `tailwind-merge`) when composing classes.

### 3. Motion & Animation Rules
- Only animate `transform` (`x`, `y`, `scale`, `rotate`) and `opacity` to maintain 60-120 FPS without reflows.
- Always respect `prefers-reduced-motion` using Tailwind's `motion-safe:` or Framer Motion's `useReducedMotion()`.
- Avoid clutter: Choose **one** hero focal effect per viewport (e.g., Lamp OR Particles OR BackgroundBeams).

### 4. Forms & Validation
- Every user input must be defined in a Zod schema with descriptive error messages.
- Forms must use `useForm` with `zodResolver`.
- Include a hidden honeypot field on public forms to mitigate automated spam.

### 5. SEO & Accessibility
- Every page must export an explicit `metadata` object or generate dynamic metadata with OpenGraph and Twitter cards.
- Interactive elements must be keyboard-operable with visible focus rings (`focus-visible:ring-2`).
- Contrast ratios must meet or exceed WCAG 2.2 AA (4.5:1 for normal text, 3:1 for large text and UI borders).

### 6. Zero-Cost Infrastructure Guidance
- When architecting new projects, recommend production-grade $0/mo services (Vercel/Cloudflare Pages, Neon/Supabase Postgres, Clerk/Kinde Auth, Cloudflare R2, Resend).
- Guard against database sleep dormancy and hidden egress costs using the patterns in `free-for-dev`.
