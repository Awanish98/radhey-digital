---
name: technical-seo
description: Master technical SEO, Next.js metadata API, Schema.org JSON-LD structured data, Open Graph / social cards, sitemaps, robots.txt, canonicalization, and Core Web Vitals optimization.
---

# Technical SEO Skill

Technical SEO ensures search engine crawlers can efficiently discover, parse, render, index, and understand web content, resulting in high organic rankings and rich search snippets.

## When to Use

- Configuring SEO metadata, Open Graph previews, and Twitter Cards in Next.js / React projects.
- Injecting valid Schema.org JSON-LD structured data (Organization, LocalBusiness, SoftwareApplication, FAQPage, Article).
- Generating dynamic `sitemap.xml` and `robots.txt` files.
- Optimizing Core Web Vitals (Largest Contentful Paint, Interaction to Next Paint, Cumulative Layout Shift).

## 1. Next.js App Router Metadata Architecture

### Static & Dynamic Metadata (`layout.tsx` / `page.tsx`)
```typescript
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://yourdomain.com"),
  title: {
    default: "Your Brand - Modern AI & Web Solutions",
    template: "%s | Your Brand",
  },
  description: "High-performance web applications, UI/UX systems, and digital engineering.",
  keywords: ["Next.js", "React", "UI/UX", "Tailwind CSS", "Web Development"],
  authors: [{ name: "Your Team", url: "https://yourdomain.com" }],
  creator: "Your Brand",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourdomain.com",
    title: "Your Brand - Modern AI & Web Solutions",
    description: "High-performance web applications, UI/UX systems, and digital engineering.",
    siteName: "Your Brand",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Your Brand Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Brand - Modern AI & Web Solutions",
    description: "High-performance web applications, UI/UX systems, and digital engineering.",
    creator: "@yourhandle",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
```

## 2. Structured Data (JSON-LD)

Inject rich snippet data into `<head>`:
```tsx
export function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Business Suite",
    operatingSystem: "Web",
    applicationCategory: "BusinessApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "128",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
```

## 3. Dynamic Sitemap & Robots.txt

### `app/sitemap.ts`
```typescript
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://yourdomain.com";

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/services`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];
}
```

### `app/robots.ts`
```typescript
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/", "/private/"],
    },
    sitemap: "https://yourdomain.com/sitemap.xml",
  };
}
```

## 4. Core Web Vitals Checklist

1. **LCP (Largest Contentful Paint < 2.5s)**:
   - Use `next/image` with `priority` on the main hero banner image.
   - Self-host web fonts with `next/font` (zero layout shift).
2. **CLS (Cumulative Layout Shift < 0.1)**:
   - Always supply explicit `width` and `height` (or aspect-ratio) on images and video embeds.
   - Reserve skeleton space for dynamic data containers.
3. **INP (Interaction to Next Paint < 200ms)**:
   - Avoid long-running JavaScript tasks on the main thread; break heavy computation with Web Workers or `scheduler.yield()`.
