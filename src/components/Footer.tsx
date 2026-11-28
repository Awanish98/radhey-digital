"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import { Phone, MessageSquare, MapPin, Mail, ArrowUpRight, ShieldCheck, CheckCircle2, Code2 } from "lucide-react";

export function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="relative bg-obsidian-950 text-text-muted border-t border-surface-border pt-16 pb-12 overflow-hidden">
      {/* Subtle top ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-emerald/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-surface-border">
          {/* Brand Info & Mission (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-surface-card border border-emerald/40 flex items-center justify-center p-1">
                <Image src="/brand/logo-symbol.svg" alt="Radhey Digital" width={32} height={32} />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-text-primary">
                RADHEY <span className="text-emerald">DIGITAL</span>
              </span>
            </Link>

            <p className="text-sm text-text-muted max-w-sm leading-relaxed">
              {t.footer.tagline}
            </p>

            {/* Direct Contact Info */}
            <div className="space-y-2 pt-2 text-xs text-text-primary">
              <div className="flex items-center gap-2">
                <Phone className="size-4 text-emerald" />
                <a href="tel:+919415848436" className="hover:text-emerald transition-colors">
                  +91 94158 48436 (Awanish Kumar, Founder)
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="size-4 text-emerald" />
                <a
                  href="https://wa.me/919415848436"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald transition-colors"
                >
                  WhatsApp: +91 94158 48436
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Code2 className="size-4 text-emerald shrink-0" />
                <a
                  href="https://jordan9.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Awanish Kumar — Software Developer & Automation Engineer Portfolio"
                  className="hover:text-emerald text-mint transition-colors inline-flex items-center gap-1 font-medium"
                >
                  <span>{t.footer.developerPortfolio}</span>
                  <ArrowUpRight className="size-3 opacity-80" />
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-emerald" />
                <span>Serving Local Businesses Across Uttar Pradesh & All India</span>
              </div>
            </div>

            {/* QR Scan Incentive */}
            <div className="pt-2 flex items-center gap-3">
              <div className="p-1.5 bg-white rounded-lg shadow-md shrink-0">
                <Image src="/qr/whatsapp-qr.png" alt="Scan WhatsApp QR" width={64} height={64} className="rounded" />
              </div>
              <div className="text-[11px] text-text-muted leading-tight">
                <span className="text-mint font-bold block">{lang === "hi" ? "व्हाट्सएप QR कोड" : "WhatsApp QR Code"}</span>
                <span>{lang === "hi" ? "कैमरे से स्कैन कर तुरंत फ्री ऑडिट पाएं।" : "Scan with phone camera for free business audit."}</span>
              </div>
            </div>
          </div>

          {/* Column 1: Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary mb-4">
              {lang === "hi" ? "डिजिटल सेवाएं" : "Core Services"}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/services/google-business-profile" className="hover:text-emerald transition-colors">
                  {lang === "hi" ? "गूगल मैप्स / GBP सेटअप" : "Google Business Profile"}
                </Link>
              </li>
              <li>
                <Link href="/services/website-development" className="hover:text-emerald transition-colors">
                  {lang === "hi" ? "बिज़नेस वेबसाइट्स" : "Business Websites"}
                </Link>
              </li>
              <li>
                <Link href="/services/whatsapp-automation" className="hover:text-emerald transition-colors">
                  {lang === "hi" ? "व्हाट्सएप ऑटोमेशन" : "WhatsApp Automation"}
                </Link>
              </li>
              <li>
                <Link href="/local-seo" className="hover:text-emerald transition-colors">
                  {lang === "hi" ? "लोकल SEO गाइड" : "Local SEO Strategy"}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-emerald transition-colors text-emerald font-semibold">
                  {lang === "hi" ? "सभी सेवाएं देखें →" : "All Services Overview →"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Transparency & Integrity */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary mb-4">
              {lang === "hi" ? "विश्वसनीयता" : "Our Ethics"}
            </h4>
            <ul className="space-y-2.5 text-xs text-text-muted">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-emerald" />
                <span>{lang === "hi" ? "पारदर्शी तय फीस (₹500 से)" : "Fixed Pricing (From ₹500)"}</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-emerald" />
                <span>{lang === "hi" ? "शून्य फर्जी रिव्यू" : "Zero Fake Reviews"}</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-emerald" />
                <span>{lang === "hi" ? "गूगल नियमों का पालन" : "Google Guidelines Adherence"}</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-emerald" />
                <span>{lang === "hi" ? "डायरेक्ट फाउंडर कंसल्टेशन" : "Direct Founder Contact"}</span>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald transition-colors text-emerald font-semibold">
                  {lang === "hi" ? "संस्थापक के बारे में →" : "About Founder Awanish →"}
                </Link>
              </li>
              <li>
                <a
                  href="https://jordan9.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Awanish Kumar — Software Developer & Automation Engineer"
                  className="hover:text-emerald transition-colors inline-flex items-center gap-1.5 text-mint font-semibold"
                >
                  <Code2 className="size-3.5 text-emerald" />
                  <span>{lang === "hi" ? "डेवलपर पोर्टफोलियो ↗" : "Developer Portfolio ↗"}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary mb-4">
              {lang === "hi" ? "नेविगेशन" : "Navigation"}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/pricing" className="hover:text-emerald transition-colors">
                  {t.nav.pricing}
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-emerald transition-colors">
                  {t.nav.portfolio}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-emerald transition-colors">
                  {t.nav.blog}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-emerald transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Live System Status Beacon */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span>© {new Date().getFullYear()} Radhey Digital. {t.footer.rights}</span>
            <span className="hidden sm:inline">•</span>
            <span className="text-text-primary/90 font-medium">
              {lang === "hi" ? "संस्थापक एवं डेवलपर: " : "Founded & Built by "}
              <a
                href="https://jordan9.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Awanish Kumar — Software Developer & Automation Engineer Portfolio"
                className="text-emerald hover:underline hover:text-mint font-semibold inline-flex items-center gap-0.5"
              >
                <span>Awanish Kumar</span>
                <ArrowUpRight className="size-3 inline opacity-70" />
              </a>
            </span>
          </div>

          <div className="flex items-center gap-2 text-emerald">
            <span className="size-2 rounded-full bg-emerald animate-pulse" />
            <span className="text-xs font-medium">{t.footer.systemStatus}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
