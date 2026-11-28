---
name: ui-ux-design
description: Execute complete UX research, information architecture, wireframing, user journey mapping, usability heuristics, and design system creation for web applications and digital products.
---

# UI/UX Design Skill

This skill guides the end-to-end design process from problem discovery and user empathy to wireframing, high-fidelity design systems, and usability evaluation.

## When to Use

- Researching target user needs, pain points, and user journey flows.
- Structuring information architecture, site navigation, and content hierarchies.
- Creating low-fidelity wireframes and high-fidelity atomic component systems.
- Conducting heuristic evaluations (Nielsen Norman 10 Heuristics) and usability audits.

## 1. The UX Research Framework

### Step 1: User Personas & Problem Framing
- **Target Persona**: Who is the primary decision-maker vs daily user?
- **Core Jobs to be Done (JTBD)**: "When I [situation], I want to [motivation], so I can [expected outcome]."
- **Pain Points**: Identify friction in existing workflows (cognitive load, excessive steps, unclear feedback).

### Step 2: Information Architecture & User Journey
- **User Flow Diagram**: Start -> Action -> Decision Point -> Success State.
- **Card Sorting & Navigation**: Group content logically into primary navigation (max 5-7 items), secondary utilities, and footer sitemaps.

## 2. UI Design System & Visual Rhythm

### The 8pt Spacing Grid
Every margin, padding, and layout dimension should be a multiple of 4px or 8px:
- `4px` (micro spacing, tight icon gaps)
- `8px` (small gaps, form element padding)
- `16px` (standard card padding, grid gap)
- `24px` (section inner separation)
- `32px`, `48px`, `64px`, `96px` (macro section spacing)

### Visual Hierarchy Principles
1. **Size & Weight**: The eye scans in an F-pattern or Z-pattern. Primary headline (`h1`) > Subhead (`h2`) > Body copy > Metadata.
2. **Color Contrast & Focal Points**: Use one vibrant accent color for the primary Call to Action (CTA). Reserve neutrals for backgrounds and borders.
3. **Information Density**: Give high-value content breathing room (generous whitespace). Compress data dashboards for high-frequency operators.

## 3. Heuristic Evaluation Checklist (Nielsen Norman)

| Heuristic | Audit Question |
| :--- | :--- |
| **Visibility of system status** | Does the interface provide instant feedback on loading, saving, or network errors? |
| **Match between system and real world** | Does the language match user terminology rather than internal code/database names? |
| **User control and freedom** | Can users easily cancel, undo, or dismiss modals and actions? |
| **Consistency and standards** | Are buttons, icons, colors, and behaviors identical across every screen? |
| **Error prevention & recovery** | Are destructive actions confirmed? Are form errors clear with recovery suggestions? |
| **Recognition rather than recall** | Are options visible instead of forcing users to remember past steps? |

## Deliverables Checklist
- [ ] User persona profile and primary JTBD
- [ ] Wireframe flow showing key paths to conversion
- [ ] Design token specification (Color, Typography, Spacing, Elevation)
- [ ] Interactive component states (Default, Hover, Active, Focus, Disabled, Loading)
- [ ] Usability and cognitive load review
