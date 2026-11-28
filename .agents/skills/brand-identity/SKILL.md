---
name: brand-identity
description: Develop complete brand identity systems including logo design principles, color theory and palettes, typography scales, design tokens, visual assets, and brand voice guidelines.
---

# Brand Identity Skill

This skill defines the strategic formulation of a brand's visual and verbal identity, ensuring consistency across web, product, marketing, and collateral.

## When to Use

- Formulating a new brand identity, logo concepts, and visual guidelines.
- Establishing primary, secondary, accent, and neutral color systems using the 60-30-10 rule.
- Selecting typography pairings (Display + Body + Monospace) with mathematical type scales.
- Creating brand style guides and translating visual identities into CSS/Tailwind design tokens.

## 1. Color System Architecture

### The 60-30-10 Rule
- **60% Dominant (Neutral Backgrounds & Canvas)**: Clean white, deep obsidian/slate, or light cream. Gives the interface breathing room.
- **30% Secondary (Structure & Cards)**: Borders, cards, sidebars, muted text, headers.
- **10% Accent (Action & Identity)**: High-energy color reserved exclusively for primary buttons, logos, active states, and key highlights.

### Palette Construction Recipe
```
Brand Palette:
├── Primary Brand Color: Core emotional anchor (e.g. Electric Indigo #4F46E5)
├── Primary Dark / Light variants: For hover, focus, active states
├── Secondary / Accent Color: Complementary or split-complementary for badges, highlights
├── Neutrals (Scale 50 - 950):
│   ├── Light: 50 (bg), 100 (surface), 200 (border)
│   ├── Medium: 400 (placeholder), 500 (muted-text)
│   └── Dark: 800 (headings), 900/950 (heavy contrast)
└── Semantic Feedback:
    ├── Success (Emerald/Green)
    ├── Warning (Amber/Yellow)
    └── Destructive (Rose/Red)
```

## 2. Typography Hierarchy & Scales

Choose fonts that communicate the brand archetype:
- **Tech / Precision**: Modern Sans-Serif (Geist, Inter, Plus Jakarta Sans, SF Pro)
- **Authority / Editorial**: Serif Display (Playfair Display, Instrument Serif, Merriweather) + Clean Sans Body
- **Developer / Tooling**: Monospace accents (Geist Mono, JetBrains Mono, Fira Code)

### The Modular Type Scale (Major Third - 1.250)
- `Display / Hero`: `3.815rem` (61px) - Bold 800
- `H1`: `3.052rem` (49px) - Bold 700
- `H2`: `2.441rem` (39px) - SemiBold 600
- `H3`: `1.953rem` (31px) - SemiBold 600
- `H4`: `1.563rem` (25px) - Medium 500
- `Body Large`: `1.25rem` (20px) - Regular 400
- `Body / Base`: `1rem` (16px) - Regular 400 (Line height 1.6)
- `Small / Caption`: `0.8rem` (13px) - Medium 500

## 3. Logo Design Principles

1. **Simplicity**: Recognizable at 16x16px favicon size. Avoid fine details or complex 3D gradients that blur at small scale.
2. **Scalability**: Must work in monochrome (all-black and all-white) before color is applied.
3. **Versatility**:
   - Primary horizontal lockup (Symbol + Wordmark)
   - Stacked / Vertical lockup
   - Standalone app icon / Favicon / Avatar symbol
4. **Clear Space**: Always define minimum padding around the logo (usually equal to the height of the symbol or letter "X").

## 4. Brand Voice & Tone Spectrum

Define where the brand sits on the 4 tone spectrums:
- **Funny vs Serious**: Professional yet approachable
- **Casual vs Formal**: Conversational and direct (avoid bureaucratic jargon)
- **Irreverent vs Respectful**: Confident and expert
- **Enthusiastic vs Matter-of-fact**: Solution-focused and clear
