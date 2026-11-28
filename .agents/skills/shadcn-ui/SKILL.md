---
name: shadcn-ui
description: Complete guide to setting up and building with shadcn/ui components in React/Next.js projects, including Radix UI primitives, Tailwind CSS integration, components.json, CVA (class-variance-authority), theming, dark mode, and reusable accessible UI patterns.
---

# shadcn/ui Component Skill

shadcn/ui provides beautifully designed, accessible, and customizable components that you can copy and paste into your apps. It is not an npm dependency; it is code owned directly in your project repository built on top of Radix UI primitives and Tailwind CSS.

## When to Use

- Building design systems, landing pages, SaaS dashboards, or full web applications with React or Next.js.
- Implementing accessible UI primitives (dialogs, dropdowns, forms, tooltips, sheets, tabs, accordions).
- Maintaining consistent design tokens, dark mode theming, and composable UI architecture.

## Installation & Setup

### 1. Initialize in Next.js / Vite Project
```bash
npx shadcn@latest init
```
This generates `components.json`, creates `lib/utils.ts` with the `cn` helper, and configures Tailwind CSS variables.

### 2. Utility Helper (`lib/utils.ts`)
```typescript
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### 3. Adding Components
```bash
npx shadcn@latest add button dialog sheet dropdown-menu form input card tabs sonner table
```

## Core Architecture & Patterns

### 1. Class Variance Authority (CVA)
Used for type-safe component variants (size, variant, intent):
```typescript
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
```

### 2. The `asChild` Polymorphic Pattern
Uses Radix `@radix-ui/react-slot` to render child elements while passing down classes and accessibility attributes:
```tsx
<Button asChild>
  <Link href="/dashboard">Go to Dashboard</Link>
</Button>
```

### 3. Theming & CSS Variables
Defined in `globals.css` with semantic color tokens:
```css
@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --primary: 221.2 83.2% 53.3%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96.1%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96.1%;
    --destructive: 0 84.2% 60.2%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 221.2 83.2% 53.3%;
    --radius: 0.5rem;
  }
  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    /* Dark mode variants */
  }
}
```

## Best Practices

1. **Own Your Code**: Modify components in `components/ui` directly to match your unique brand requirements.
2. **Accessible Form Handling**: Pair with `react-hook-form` and `zod` via `components/ui/form.tsx`.
3. **Compound Components**: Follow Radix compound structures (`Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`).
4. **Toast Notifications**: Prefer `Sonner` (`components/ui/sonner.tsx`) for performant, stacking toast messages.
