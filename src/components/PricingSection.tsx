"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { Check, X, MessageSquare, ArrowRight, Sparkles } from "lucide-react";

export function PricingSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="pricing" className="py-20 md:py-28 bg-surface/40 border-t border-surface-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald/20 bg-emerald/5 text-xs font-semibold text-emerald">
            {t.pricing.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight">
            {t.pricing.title}
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {t.pricing.subtitle}
          </p>
        </div>

        {/* 3 Growth Plan Cards */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Card 1: Starter Setup */}
          <div className="p-8 rounded-3xl bg-surface-card border border-surface-border hover:border-emerald/30 transition-all flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-text-primary">{t.pricing.starter.name}</h3>
                <p className="text-xs text-mint font-semibold mt-1">{t.pricing.starter.type}</p>
                <p className="text-xs text-text-muted mt-2 leading-relaxed">{t.pricing.starter.desc}</p>
              </div>

              <div className="pt-4 border-t border-surface-border space-y-2.5">
                <p className="text-xs font-bold text-text-primary uppercase tracking-wider">
                  {lang === "hi" ? "क्या शामिल है:" : "What's Included:"}
                </p>
                {t.pricing.starter.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-text-muted">
                    <Check className="size-4 text-emerald shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 space-y-2">
                <p className="text-xs font-bold text-text-muted uppercase tracking-wider">
                  {lang === "hi" ? "क्या शामिल नहीं है:" : "Not Included:"}
                </p>
                {t.pricing.starter.notIncluded.map((not, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-text-muted/80">
                    <X className="size-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{not}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <a
                href="https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20to%20discuss%20the%20Starter%20Setup%20Plan%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl border border-emerald/30 bg-surface-elevated hover:bg-emerald hover:text-obsidian text-emerald font-bold text-xs transition-all flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none active:scale-[0.98]"
              >
                <MessageSquare className="size-3.5" />
                <span>{t.pricing.starter.cta}</span>
              </a>
            </div>
          </div>

          {/* Card 2: Full Business Setup & Growth - Featured */}
          <div className="p-8 rounded-3xl bg-surface-elevated border-2 border-emerald relative flex flex-col justify-between space-y-6 shadow-2xl scale-100 lg:scale-105 z-10">
            {/* Popular Badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-emerald text-obsidian text-xs font-extrabold uppercase tracking-wider shadow-lg flex items-center gap-1.5">
              <Sparkles className="size-3.5" />
              <span>{t.pricing.growth.popularBadge}</span>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-text-primary">{t.pricing.growth.name}</h3>
                <p className="text-xs text-mint font-semibold mt-1">{t.pricing.growth.type}</p>
                <p className="text-xs text-text-muted mt-2 leading-relaxed">{t.pricing.growth.desc}</p>
              </div>

              <div className="pt-4 border-t border-surface-border space-y-2.5">
                <p className="text-xs font-bold text-text-primary uppercase tracking-wider">
                  {lang === "hi" ? "क्या शामिल है:" : "What's Included:"}
                </p>
                {t.pricing.growth.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-text-primary">
                    <Check className="size-4 text-emerald shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 space-y-2">
                <p className="text-xs font-bold text-text-muted uppercase tracking-wider">
                  {lang === "hi" ? "क्या शामिल नहीं है:" : "Not Included:"}
                </p>
                {t.pricing.growth.notIncluded.map((not, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-text-muted/80">
                    <X className="size-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{not}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <a
                href="https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20to%20discuss%20the%20Full%20Business%20Growth%20Plan%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-4 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-sm shadow-xl transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
              >
                <MessageSquare className="size-4" />
                <span>{t.pricing.growth.cta}</span>
              </a>
            </div>
          </div>

          {/* Card 3: Custom Website & AI Solutions */}
          <div className="p-8 rounded-3xl bg-surface-card border border-surface-border hover:border-emerald/30 transition-all flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-text-primary">{t.pricing.custom.name}</h3>
                <p className="text-xs text-mint font-semibold mt-1">{t.pricing.custom.type}</p>
                <p className="text-xs text-text-muted mt-2 leading-relaxed">{t.pricing.custom.desc}</p>
              </div>

              <div className="pt-4 border-t border-surface-border space-y-2.5">
                <p className="text-xs font-bold text-text-primary uppercase tracking-wider">
                  {lang === "hi" ? "मुख्य क्षमताएं:" : "Key Capabilities:"}
                </p>
                {t.pricing.custom.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-text-muted">
                    <Check className="size-4 text-emerald shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/contact"
                className="w-full py-3.5 px-4 rounded-xl border border-surface-border bg-surface-elevated hover:bg-surface-highlight text-text-primary font-bold text-xs transition-colors flex items-center justify-center gap-2 text-center focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none active:scale-[0.98]"
              >
                <span>{t.pricing.custom.cta}</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Commitment Statement */}
        <div className="mt-12 text-center text-xs text-text-dim max-w-2xl mx-auto">
          {lang === "hi"
            ? "नोट: प्रत्येक योजना आपकी दुकान या क्लिनिक की विशिष्ट आवश्यकताओं के अनुसार तैयार की जाती है। गूगल प्रोफाइल वेरिफिकेशन पूरी तरह आधिकारिक नियमों के तहत की जाती है।"
            : "Note: Each plan is customized to your business goals. Google profile verification adheres strictly to official Google guidelines."}
        </div>
      </div>
    </section>
  );
}
