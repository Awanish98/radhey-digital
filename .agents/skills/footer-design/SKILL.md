---
name: footer-design
description: Design world-class website footers, multi-column sitemaps, oversized brand wordmarks, newsletter lead-magnets, and trust architectures inspired by footer.design curation.
---

# Footer Design (`footer.design`) Skill

Inspired by the curated collection at [footer.design](https://footer.design), this skill details how to design and build world-class website footers that leave a lasting impression, provide effortless navigation, and capture final conversion opportunities.

## When to Use

- Designing the bottom section of websites, web applications, or landing pages.
- Building responsive multi-column sitemaps (Product, Solutions, Resources, Company, Legal).
- Integrating lead-capture newsletter blocks with instant feedback.
- Adding oversized brand wordmarks, live system status beacons, and compliance trust signals.

## The 4 Footer Archetypes

### 1. The Architectural Mega-Sitemap
Best for SaaS, platforms, and developer tools with extensive documentation and features:
- Multi-column link lists organized by user intent.
- Mobile collapse into accessible accordions to prevent excessive scrolling on phones.

### 2. The Atmospheric / Oversized Wordmark Footer
Best for design agencies, fashion brands, and cutting-edge startups:
- Massive, edge-to-edge brand name rendered in low-opacity or outlined typography.
- Subtle top ambient gradient separating the main body from the dark footer anchor.

### 3. The Action-First / Newsletter Footer
Best for content sites, media brands, and developer newsletters:
- Prominent email subscription box taking center stage above the legal links.
- Explicit value proposition ("Get our weekly teardown of high-converting UI").

### 4. The Minimalist Utility Bar
Best for clean web apps, dashboards, and focused checkout pages:
- Single horizontal row with copyright, status beacon, light/dark mode switch, and social links.

## Complete Production Recipe: Modern SaaS Mega Footer

```tsx
import Link from "next/link";
import { ArrowUpRight, Github, Twitter, Linkedin, ShieldCheck } from "lucide-react";

const footerNavigation = {
  product: [
    { name: "Features", href: "/features" },
    { name: "Integrations", href: "/integrations" },
    { name: "Pricing", href: "/pricing" },
    { name: "Changelog", href: "/changelog" },
    { name: "Roadmap", href: "/roadmap" },
  ],
  resources: [
    { name: "Documentation", href: "/docs" },
    { name: "API Reference", href: "/docs/api" },
    { name: "Guides & Tutorials", href: "/blog" },
    { name: "Community Discord", href: "https://discord.gg", external: true },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers", badge: "Hiring" },
    { name: "Brand Assets", href: "/brand" },
    { name: "Contact Support", href: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Security & SOC2", href: "/security" },
    { name: "Cookie Settings", href: "#cookies" },
  ],
};

export function ModernFooter() {
  return (
    <footer className="relative bg-neutral-950 text-neutral-300 border-t border-neutral-800/80 pt-16 pb-12 overflow-hidden">
      {/* Ambient glow in background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-primary/10 blur-[90px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-16 border-b border-neutral-800">
          {/* Brand & Newsletter Column (2 Cols wide) */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <span className="size-6 rounded-lg bg-primary flex items-center justify-center text-white text-xs">▲</span>
              <span>YourBrand</span>
            </Link>
            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
              Engineering the next generation of web applications, fluid micro-interactions, and design systems.
            </p>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <form className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 text-sm bg-neutral-900 border border-neutral-800 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors whitespace-nowrap"
                >
                  Join
                </button>
              </form>
              <p className="text-[11px] text-neutral-500 mt-2">Zero spam. Unsubscribe anytime.</p>
            </div>
          </div>

          {/* Navigation Columns */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-4">Product</h4>
            <ul className="space-y-2.5 text-sm">
              {footerNavigation.product.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-4">Resources</h4>
            <ul className="space-y-2.5 text-sm">
              {footerNavigation.resources.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-white transition-colors inline-flex items-center gap-1">
                    <span>{item.name}</span>
                    {item.external && <ArrowUpRight className="size-3 text-neutral-500" />}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              {footerNavigation.company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-white transition-colors inline-flex items-center gap-2">
                    <span>{item.name}</span>
                    {item.badge && (
                      <span className="px-1.5 py-0.5 text-[10px] rounded bg-primary/20 text-primary font-medium">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-4">Legal</h4>
            <ul className="space-y-2.5 text-sm">
              {footerNavigation.legal.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} YourBrand Inc. All rights reserved.</span>
            <div className="flex items-center gap-1 text-emerald-400">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>All Systems Operational</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 text-neutral-400">
            <Link href="https://twitter.com" aria-label="Twitter" className="hover:text-white">
              <Twitter className="size-4" />
            </Link>
            <Link href="https://github.com" aria-label="GitHub" className="hover:text-white">
              <Github className="size-4" />
            </Link>
            <Link href="https://linkedin.com" aria-label="LinkedIn" className="hover:text-white">
              <Linkedin className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

## Footer Design Best Practices
1. **Never Trap the User**: Provide quick paths back to top navigation or key conversion pages.
2. **Accessible Contrast**: Backgrounds must meet WCAG contrast for link text (light gray text `#9ca3af` against `#0a0a0a` passes AA).
3. **Trust & Security Badges**: Place security certifications (SOC2, HIPAA, ISO) near the bottom to solidify credibility before checkout.
