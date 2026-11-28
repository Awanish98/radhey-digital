---
name: accessibility-wcag
description: Implement and audit web accessibility according to WCAG 2.2 Level AA guidelines, including keyboard navigation, focus management, ARIA roles, color contrast, and screen reader compatibility.
---

# Accessibility (WCAG 2.2 Level AA) Skill

Ensuring web applications are universally accessible to users with visual, auditory, motor, or cognitive impairments. Compliant with W3C WCAG 2.2 Level AA standards.

## When to Use

- Designing and coding interactive UI components (dialogs, dropdowns, menus, forms, carousels).
- Implementing complete keyboard navigation (tabbing order, escape handling, focus traps).
- Auditing contrast ratios, touch target sizes, and screen reader announcements.
- Ensuring compliance with legal standards (ADA, Section 508, European Accessibility Act).

## Core Principles: P-O-U-R

### 1. Perceivable
- **Text Alternatives**: All `<img>` tags must have descriptive `alt` text. Decorative images must have `alt=""` and `aria-hidden="true"`.
- **Contrast Ratios**:
  - Normal text (< 18pt or < 14pt bold): minimum **4.5:1** contrast against background.
  - Large text (≥ 18pt or ≥ 14pt bold): minimum **3:1** contrast.
  - UI components and focus borders: minimum **3:1** contrast.
- **Audio/Video**: Provide captions and transcripts for multimedia.

### 2. Operable
- **Keyboard Navigation**:
  - Every interactive element must be reachable and actionable via `Tab` and `Enter`/`Space`.
  - Never trap focus without an Escape route.
  - Modals must trap focus inside while open and return focus to trigger on close.
- **Visible Focus States**: Never write `outline: none` without providing an alternative like `focus-visible:ring-2`.
- **Target Size (WCAG 2.2 SC 2.5.8)**:
  - Minimum touch target size is **24x24 CSS px** (recommended **44x44 px** for mobile primary touch targets).

### 3. Understandable
- **Consistent Navigation**: Menus and search remain in the same order across pages.
- **Clear Form Labels & Error Messages**:
  - Always link `<label htmlFor="id">` to `<input id="id">`.
  - Use `aria-invalid="true"` and `aria-describedby="error-id"` when validation fails.
- **Plain Language**: Provide clear instructions for complex tasks.

### 4. Robust
- **Semantic HTML5 First**: Prefer `<button>`, `<nav>`, `<main>`, `<header>`, `<footer>`, `<aside>`, `<dialog>` over generic `<div>` elements.
- **ARIA as Progressive Enhancement**: "No ARIA is better than Bad ARIA." Only add ARIA when native HTML lacks the semantic capability.

## Keyboard Interaction Pattern: Accessible Modal Dialog

```tsx
import { useEffect, useRef } from "react";

export function AccessibleDialog({ isOpen, onClose, title, children }: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    // Handle Escape key
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    // Lock background scroll
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
    >
      <div
        ref={dialogRef}
        className="w-full max-w-lg bg-card rounded-2xl p-6 shadow-2xl border focus:outline-none"
        tabIndex={-1}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 id="dialog-title" className="text-xl font-bold">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1 rounded-md hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary"
          >
            ✕
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}
```

## Quick Accessibility Audit Checklist

- [ ] All forms have explicit associated `<label>` elements.
- [ ] Tab order follows logical visual reading order.
- [ ] No keyboard traps exist.
- [ ] Focus rings are clearly visible on all interactive elements (`focus-visible:ring-2`).
- [ ] Color is never the sole indicator of meaning (pair color with an icon or text label).
- [ ] Page has a `Skip to main content` link at the top.
- [ ] Zooming to 200% does not break content or cause horizontal scrolling.
