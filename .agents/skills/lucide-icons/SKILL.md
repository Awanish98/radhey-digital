---
name: lucide-icons
description: Standardize icon usage across React/Next.js projects with Lucide Icons (lucide-react), ensuring visual consistency, optimal bundle size/tree-shaking, accessibility (ARIA), sizing, and dynamic rendering.
---

# Lucide Icons Skill

Lucide Icons (`lucide-react`) is the modern, open-source icon library designed as the spiritual successor to Feather Icons. It provides clean, geometric, customizable SVGs and acts as the official icon set for shadcn/ui.

## When to Use

- Adding visual cues, navigation symbols, actions, and status indicators in web applications.
- Maintaining consistent icon stroke weight, proportions, and visual hierarchy across components.
- Building accessible icon buttons and loading spinners without icon font bloat.

## Installation & Setup

```bash
npm install lucide-react
```

## Core Patterns & Conventions

### 1. Tree-Shakeable Direct Imports
Always import individual icons directly from `lucide-react`:
```tsx
import { ArrowRight, Check, Search, AlertCircle, Loader2 } from "lucide-react";

export function SearchButton({ isLoading }: { isLoading: boolean }) {
  return (
    <button className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-white text-sm">
      {isLoading ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Search className="size-4" />
      )}
      <span>Search</span>
    </button>
  );
}
```

### 2. Standard Size & Stroke Scale
Maintain visual balance by standardizing sizing:
- **Small (Badges, inline text, chips)**: `size={14}` or `className="size-3.5"` (stroke 1.75px)
- **Standard (Buttons, inputs, nav items)**: `size={16}` or `className="size-4"` (stroke 2px)
- **Medium (Cards, list actions)**: `size={20}` or `className="size-5"` (stroke 2px)
- **Large (Feature highlights, hero icons)**: `size={32}` or `className="size-8"` (stroke 1.5px)

```tsx
<ArrowRight className="size-4 stroke-[2]" />
```

### 3. Accessibility Discipline
- **Decorative Icons**: When an icon accompanies visible text, mark it hidden from screen readers:
  ```tsx
  <button className="flex items-center gap-2">
    <Check className="size-4" aria-hidden="true" />
    <span>Save Changes</span>
  </button>
  ```
- **Icon-Only Buttons**: Must provide an explicit accessible name:
  ```tsx
  <button aria-label="Close dialog" className="p-1 rounded hover:bg-muted">
    <X className="size-4" aria-hidden="true" />
  </button>
  ```

### 4. Dynamic Icon Lookup Pattern
When icons are driven by data or CMS, use a safe, bounded icon dictionary:
```tsx
import { Calendar, Users, BarChart3, Settings, type LucideIcon } from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  calendar: Calendar,
  users: Users,
  analytics: BarChart3,
  settings: Settings,
};

export function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = ICON_MAP[name] || Calendar;
  return <IconComponent className={className} aria-hidden="true" />;
}
```

## Best Practices

1. **Color Inheritance**: Let icons inherit text color via `currentColor` instead of hardcoding stroke colors.
2. **Interactive States**: Animate icons on hover subtly (e.g., `group-hover:translate-x-1 transition-transform` on `ArrowRight`).
3. **Loading States**: Use `<Loader2 className="animate-spin" />` for standard spinners.
