# Technical & Local SEO Checklist — Radhey Digital

This document tracks all implemented SEO standards, structured data, and local search configurations for Radhey Digital.

---

## 1. On-Page & Technical SEO

- [x] **Metadata Architecture**: Next.js App Router metadata API configured in `layout.tsx` with dynamic title templates, comprehensive descriptions, author citations, and keywords.
- [x] **Canonical URLs**: Base canonical domain explicitly defined as `https://radheydigital.com`.
- [x] **Open Graph & Twitter Cards**: High-resolution 1200×630 social preview card (`/brand/social-avatar.png`), site name, and locale configurations (`hi_IN`, `en_IN`).
- [x] **Sitemap**: Dynamic `sitemap.ts` generating `sitemap.xml` with priorities (1.0 for homepage, 0.95 for GBP landing page) and update frequencies.
- [x] **Robots**: Configured `robots.ts` granting full access to search engine spiders while protecting private endpoints.
- [x] **Semantic HTML5**: Native tags (`header`, `main`, `footer`, `section`, `article`, `nav`, `button`) utilized throughout the codebase.
- [x] **Heading Hierarchy**: Strict single `h1` per page, followed by logical `h2` and `h3` structures.
- [x] **Mobile-First Responsive Layouts**: Fluid breakpoints covering 360px (mobile compact), 390px (standard smartphone), 768px (tablet), 1366px (laptop), and 1920px (desktop).
- [x] **Core Web Vitals**: Inline SVGs, zero cumulative layout shifts (CLS), unoptimized local assets, and fast execution for sub-1.5s load times.

---

## 2. Structured Data (JSON-LD)

Implemented in `src/app/layout.tsx`:
```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Radhey Digital",
  "description": "Professional digital agency providing Google Business Profile setup, Local SEO, custom websites, and WhatsApp automation for local businesses across India.",
  "url": "https://radheydigital.com",
  "telephone": "+919415848436",
  "founder": {
    "@type": "Person",
    "name": "Awanish Kumar",
    "jobTitle": "Software Developer & Automation Engineer",
    "url": "https://jordan9.netlify.app/",
    "telephone": "+919415848436",
    "sameAs": [
      "https://jordan9.netlify.app/",
      "https://wa.me/919415848436"
    ]
  },
  "areaServed": {
    "@type": "Country",
    "name": "India"
  },
  "priceRange": "₹500 - ₹999+",
  "openingHours": "Mo-Sa 09:00-21:00",
  "sameAs": [
    "https://wa.me/919415848436"
  ]
}
```

---

## 3. Local Search Optimization Strategy

1. **Natural Indian Search Query Targeting**:
   - "Google Maps par shop kaise dale"
   - "Google Business Profile verification India"
   - "Dukaan ko Google par kaise laye"
   - "Local SEO services in Uttar Pradesh"
   - "Business website banwaye"
2. **Doorstep GPS Pin Accuracy**: Dedicated service guidance emphasizing precise coordinate placement to prevent navigation errors.
3. **Review Management**: Ethical customer feedback workflows utilizing countertop QR code stands and automated WhatsApp follow-ups.
