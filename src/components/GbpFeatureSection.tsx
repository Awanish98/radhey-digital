"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { MapPin, CheckCircle2, ArrowRight, AlertCircle, ShieldAlert } from "lucide-react";

export function GbpFeatureSection() {
  const { lang, t } = useLanguage();

  return (
    <section className="py-20 md:py-28 bg-obsidian relative overflow-hidden">
      {/* Background illumination */}
      <div className="absolute right-0 top-1/3 w-[500px] h-[500px] bg-emerald/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Deep Dive Info */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald/30 bg-emerald/10 text-xs font-semibold text-mint">
              📍 {t.gbpFeature.badge}
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight leading-[1.18]">
              {t.gbpFeature.title}
            </h2>

            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              {t.gbpFeature.subtitle}
            </p>

            {/* Core Benefits Checklist */}
            <div className="space-y-3 pt-2">
              {t.gbpFeature.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="size-5 rounded-full bg-emerald/15 text-emerald flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="size-3.5" />
                  </div>
                  <span className="text-sm text-text-primary leading-snug">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Regulatory & Google Policy Disclaimer */}
            <div className="p-4 rounded-xl bg-surface-card border border-surface-highlight text-xs text-text-muted flex items-start gap-3 shadow-inner">
              <ShieldAlert className="size-5 text-mint shrink-0 mt-0.5" />
              <p className="leading-relaxed">{t.gbpFeature.disclaimer}</p>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/services/google-business-profile"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>{t.gbpFeature.cta}</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-surface-border bg-surface-card text-text-primary font-semibold text-sm hover:bg-surface-elevated transition-colors text-center"
              >
                {lang === "hi" ? "सलाह के लिए फॉर्म भरें" : "Request Free Consultation"}
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Anatomy of an Optimized Listing */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-surface-border bg-surface-card p-6 sm:p-8 space-y-6 shadow-2xl relative">
              <div className="flex items-center justify-between pb-4 border-b border-surface-border">
                <span className="text-xs font-mono uppercase tracking-wider text-text-dim">
                  {lang === "hi" ? "सटीक प्रोफाइल संरचना" : "Profile Architecture"}
                </span>
                <span className="text-xs font-bold text-mint">Google Maps Ready</span>
              </div>

              {/* Anatomy points */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="size-6 rounded-lg bg-emerald/20 text-emerald text-xs font-bold flex items-center justify-center shrink-0">1</span>
                  <div>
                    <h4 className="text-sm font-bold text-text-primary">{lang === "hi" ? "सटीक GPS लोकेशन" : "Doorstep GPS Coordinates"}</h4>
                    <p className="text-xs text-text-muted mt-0.5">{lang === "hi" ? "ग्राहक बिना भटके सीधे दुकान के सामने पहुंचे।" : "Accurate doorstep navigation on mobile maps."}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="size-6 rounded-lg bg-emerald/20 text-emerald text-xs font-bold flex items-center justify-center shrink-0">2</span>
                  <div>
                    <h4 className="text-sm font-bold text-text-primary">{lang === "hi" ? "लोकल सर्च कीवर्ड्स" : "Local Search Categories"}</h4>
                    <p className="text-xs text-text-muted mt-0.5">{lang === "hi" ? "आपके क्षेत्र में सबसे ज्यादा सर्च होने वाली श्रेणियां।" : "Top searching industry terms mapped properly."}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="size-6 rounded-lg bg-emerald/20 text-emerald text-xs font-bold flex items-center justify-center shrink-0">3</span>
                  <div>
                    <h4 className="text-sm font-bold text-text-primary">{lang === "hi" ? "सच्ची फोटो व समय सारिणी" : "Exterior Sign & Operating Hours"}</h4>
                    <p className="text-xs text-text-muted mt-0.5">{lang === "hi" ? "दुकान के बाहर का बोर्ड व त्योहारों पर खुलने का समय।" : "Exterior branding photos & real working schedule."}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="size-6 rounded-lg bg-emerald/20 text-emerald text-xs font-bold flex items-center justify-center shrink-0">4</span>
                  <div>
                    <h4 className="text-sm font-bold text-text-primary">{lang === "hi" ? "डायरेक्ट कॉल व व्हाट्सएप" : "Instant Call & Chat Links"}</h4>
                    <p className="text-xs text-text-muted mt-0.5">{lang === "hi" ? "एक क्लिक में ग्राहक का फोन या व्हाट्सएप मैसेज।" : "Zero friction one-tap direct customer connect."}</p>
                  </div>
                </div>
              </div>

              {/* Bottom Quote / Guarantee Statement */}
              <div className="p-3.5 rounded-xl bg-surface-elevated border border-surface-border text-xs text-text-muted text-center">
                {lang === "hi"
                  ? "हम गूगल गाइडलाइंस का 100% पालन करते हैं ताकि प्रोफाइल सुरक्षित रहे।"
                  : "We adhere 100% to Google's official policies to ensure permanent compliance."}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
