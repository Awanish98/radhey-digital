---
name: motionin-design
description: Implement tactile UI/UX motion design, spring-physics components, orchestrated micro-interactions, and momentum-driven web experiences inspired by motionin.design.
---

# Motion In Design (`motionin.design`) Skill

Inspired by [motionin.design](https://motionin.design), this skill captures the essence of contemporary UI motion design: choreography, fluid spatial transitions, staggered entrances, and tactile interaction models.

## When to Use

- Staggering content reveals (hero sections, product lists, dashboard metrics) to guide the user's eye naturally.
- Creating fluid spatial transitions between states (expanding pill buttons into cards, dynamic islands).
- Implementing delightful micro-interactions: like buttons, bookmark animations, progress meters.
- Bringing static e-commerce or SaaS products to life with momentum-driven motion.

## Motion Choreography Principles

1. **Directional Continuity**: Elements should enter from where they logically originate (e.g. navigation slides down from the header; toasts slide up from bottom).
2. **Staggered Hierarchy**: Never animate everything simultaneously. Animate in waves: Background -> Main Title (0ms) -> Subhead (+80ms) -> CTA Button (+160ms) -> Supporting Cards (+240ms).
3. **Spatial Anchoring**: Use shared layout animations (`layoutId`) so the user feels like elements are morphing rather than disappearing and reappearing.

## Core Interaction Patterns

### 1. Dynamic Island / Morphing Pill Component
Smoothly expands from a small status indicator pill into a detailed contextual card:
```tsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ShieldCheck, X } from "lucide-react";

export function MorphingStatusPill() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex justify-center p-8">
      <motion.div
        layout
        onClick={() => setIsExpanded(!isExpanded)}
        transition={{ type: "spring", stiffness: 450, damping: 32 }}
        className="bg-neutral-900 text-white rounded-3xl p-4 shadow-xl border border-neutral-800 cursor-pointer overflow-hidden"
        style={{ borderRadius: isExpanded ? 24 : 9999 }}
      >
        <motion.div layout className="flex items-center gap-3">
          <div className="size-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <ShieldCheck className="size-5" />
          </div>
          <div>
            <motion.p layout className="text-sm font-semibold">Security Guard Active</motion.p>
            {!isExpanded && (
              <motion.span layout className="text-xs text-neutral-400">Tap for details</motion.span>
            )}
          </div>
        </motion.div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-4 pt-4 border-t border-neutral-800 space-y-2 text-xs text-neutral-300"
            >
              <div className="flex justify-between">
                <span>Database encryption:</span>
                <span className="text-emerald-400 font-mono">AES-256</span>
              </div>
              <div className="flex justify-between">
                <span>Threat protection:</span>
                <span className="text-emerald-400 font-mono">Active</span>
              </div>
              <p className="text-neutral-500 text-[11px] mt-2">Zero vulnerabilities detected in current session.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
```

### 2. Orchestrated Staggered Entrance
```tsx
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 380,
      damping: 26,
    },
  },
};

export function StaggeredGrid({ items }) {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {items.map((entry) => (
        <motion.div key={entry.id} variants={item} className="p-6 rounded-2xl bg-card border shadow-sm">
          <h4 className="font-bold">{entry.title}</h4>
          <p className="text-sm text-muted-foreground mt-2">{entry.description}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
```

### 3. Tactile Feedback Checkbox / Toggle
When clicked, the checkmark draws itself with SVG path length animation:
```tsx
import { motion } from "framer-motion";

export function AnimatedCheckmark({ checked }: { checked: boolean }) {
  return (
    <svg className="size-6" viewBox="0 0 24 24">
      <motion.path
        fill="none"
        strokeWidth="3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 13l4 4L19 7"
        initial={false}
        animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      />
    </svg>
  );
}
```

## Motion Review Checklist
- [ ] Motion completes within 200ms-400ms (never force users to wait for animations to click).
- [ ] Transitions maintain continuous spatial orientation.
- [ ] No layout reflow or repaint triggers in performance profiling.
- [ ] All elements are functional even if JavaScript animations fail or are turned off.
