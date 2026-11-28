"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Star, ShieldCheck, MapPin, Quote, Sparkles } from "lucide-react";

export function TestimonialsSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="reviews" className="py-20 md:py-28 bg-obsidian border-t border-surface-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald/20 bg-emerald/5 text-xs font-semibold text-emerald">
            <Sparkles className="size-3 text-emerald" />
            <span>{t.testimonials.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight">
            {t.testimonials.title}
          </h2>

          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {t.testimonials.subtitle}
          </p>

          {/* Aggregate Rating Banner */}
          <div className="pt-2 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-surface-card border border-surface-border text-xs text-text-primary shadow-sm">
            <div className="flex text-amber-400 gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="size-3.5 fill-amber-400" />
              ))}
            </div>
            <span className="font-bold">{t.testimonials.ratingSummary}</span>
          </div>
        </div>

        {/* 4 Client Reviews Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.testimonials.reviews.map((rev, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-surface-card border border-surface-border hover:border-emerald/40 transition-all duration-300 space-y-6 shadow-xl flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Review Header: Stars & Category */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400 gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="size-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-mint bg-emerald/10 border border-emerald/20 px-2.5 py-0.5 rounded-full">
                    {rev.category}
                  </span>
                </div>

                {/* Highlight Stat Pill */}
                <div className="inline-block px-3 py-1 rounded-lg bg-surface-elevated border border-surface-border text-xs font-bold text-emerald">
                  {rev.highlight}
                </div>

                {/* Quote */}
                <div className="relative">
                  <Quote className="size-6 text-surface-highlight absolute -top-2 -left-1 opacity-40 pointer-events-none" />
                  <p className="text-sm text-text-primary/90 leading-relaxed italic pl-4 font-normal">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>
              </div>

              {/* Reviewer Profile */}
              <div className="pt-4 border-t border-surface-border flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-text-primary group-hover:text-emerald transition-colors">
                    {rev.name}
                  </h4>
                  <p className="text-xs text-text-muted mt-0.5 font-medium">
                    {rev.business}
                  </p>
                  <p className="text-[11px] text-text-dim flex items-center gap-1 mt-0.5">
                    <MapPin className="size-3 text-emerald" />
                    <span>{rev.location}</span>
                  </p>
                </div>

                <div className="flex items-center gap-1 text-[11px] text-emerald bg-emerald/10 border border-emerald/20 px-2.5 py-1 rounded-full font-semibold">
                  <ShieldCheck className="size-3.5" />
                  <span>{lang === "hi" ? "सत्यापित ग्राहक" : "Verified Client"}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Trust Action */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-surface-elevated/70 border border-surface-border text-center max-w-3xl mx-auto space-y-4">
          <h3 className="text-lg sm:text-xl font-bold text-text-primary">
            {lang === "hi"
              ? "क्या आप भी अपनी दुकान को गूगल मैप्स पर शीर्ष स्थान पर देखना चाहते हैं?"
              : "Ready to put your business in the Google Local 3-Pack?"}
          </h3>
          <p className="text-xs sm:text-sm text-text-muted max-w-xl mx-auto">
            {lang === "hi"
              ? "शुरुआती जांच और परामर्श बिल्कुल निःशुल्क है। सीधा फाउंडर अवनीश कुमार से मार्गदर्शन पाएं।"
              : "Initial audit and doorstep GPS verification guidance is 100% free with founder Awanish Kumar."}
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/919415848436?text=Hello%20Awanish%20ji,%20I%20want%20to%20audit%20my%20local%20business%20listing."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-sm shadow-md transition-all active:scale-[0.98]"
            >
              {lang === "hi" ? "व्हाट्सएप पर फ्री ऑडिट कराएं" : "Claim Free Business Audit"}
            </a>
            <a
              href="tel:+919415848436"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-surface-border bg-surface-card hover:bg-surface-elevated text-text-primary font-bold text-sm transition-all"
            >
              {lang === "hi" ? "कॉल: +91 94158 48436" : "Call: +91 94158 48436"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
