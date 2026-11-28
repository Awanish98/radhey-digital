---
name: tailwind-css
description: Master Tailwind CSS for responsive styling, design system token architecture, dark mode, custom utilities, layout systems (Flexbox, Grid), container queries, typography, and modern Tailwind v3 and v4 features.
---

# Tailwind CSS Skill

Tailwind CSS is an efficient utility-first CSS framework for rapid UI development, predictable design tokens, and ultra-responsive layouts.

## When to Use

- Developing responsive, fluid web interfaces for mobile, tablet, and desktop viewports.
- Building custom design systems with standardized color palettes, typography scales, spacing, and elevation.
- Implementing dark mode theming and container-query-driven components.
- Optimizing production bundle sizes with automatic dead-code elimination.

## Architecture & Configuration

### 1. Semantic Design Tokens (`tailwind.config.ts` or CSS variables)
Use semantic color tokens rather than hardcoded hex values:
```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        border: "hsl(var(--border))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("@tailwindcss/container-queries")],
};
export default config;
```

## Responsive Layouts & Breakpoint Discipline

Always design **Mobile-First**. Unprefixed utilities apply to mobile screens; breakpoint prefixes (`sm:`, `md:`, `lg:`, `xl:`, `2xl:`) apply at and above the respective breakpoint:

```tsx
// Grid: 1 col on mobile, 2 cols on tablet, 3 cols on desktop
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4 md:p-8 max-w-7xl mx-auto">
  <Card />
  <Card />
  <Card />
</div>
```

### Container Queries
For components that should respond to their parent container rather than viewport:
```tsx
// Parent container
<div className="@container">
  {/* Switch from stacked to side-by-side when card container is wider than 30rem */}
  <div className="flex flex-col @md:flex-row gap-4 items-center">
    <Avatar />
    <UserInfo />
  </div>
</div>
```

## Essential Utility Patterns

### 1. Modern Flex & Centering
```tsx
// Perfect center
<div className="flex items-center justify-center min-h-[300px]">...</div>

// Space-between with responsive wrap
<div className="flex flex-wrap items-center justify-between gap-4">...</div>
```

### 2. Glassmorphism & Frosted Glass
```tsx
<div className="bg-background/80 backdrop-blur-md border border-white/10 shadow-lg rounded-2xl p-6">
  Frosted glass card content
</div>
```

### 3. Accessible Focus Rings
```tsx
<button className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ring-offset-background">
  Click me
</button>
```

### 4. Typography (`@tailwindcss/typography`)
For markdown and rich text blog content:
```tsx
<article className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-primary hover:prose-a:underline">
  {content}
</article>
```

## Code Quality & Anti-Patterns

1. **Avoid Class Clashes**: Always use `cn()` (`twMerge(clsx(...))`) when accepting external `className` props.
2. **Never String-Interpolate Dynamic Class Names**:
   - ❌ WRONG: `className={`text-${color}-500`}` (Tailwind's scanner cannot detect dynamic strings at build time).
   - ✅ CORRECT: Map keys to full static class names:
     ```typescript
     const colorMap = {
       blue: "text-blue-500 bg-blue-50",
       emerald: "text-emerald-500 bg-emerald-50",
     };
     ```
3. **Logical Spacing**: Stick to Tailwind's 4px spacing scale (`p-4` = 16px, `p-6` = 24px, `p-8` = 32px) rather than arbitrary bracket values like `p-[23px]`.
