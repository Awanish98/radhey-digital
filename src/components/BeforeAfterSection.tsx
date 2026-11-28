"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { XCircle, CheckCircle2, TrendingUp, Sparkles, ArrowRight } from "lucide-react";

export function BeforeAfterSection() {
  const { lang, t } = useLanguage();

  return (
    <section className="py-20 md:py-28 bg-surface/30 border-y border-surface-border relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-96 h-96 bg-emerald/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald/20 bg-emerald/5 text-xs font-semibold text-emerald">
            <Sparkles className="size-3 text-emerald" />
            <span>{t.beforeAfter.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight">
            {t.beforeAfter.title}
          </h2>

          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {t.beforeAfter.subtitle}
          </p>
        </div>

        {/* 3 Before vs After Comparison Cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {t.beforeAfter.items.map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-surface-card border border-surface-border overflow-hidden shadow-xl flex flex-col justify-between hover:border-emerald/40 transition-all group"
            >
              {/* Card Header & Result Stat */}
              <div className="p-6 border-b border-surface-border bg-surface-elevated/60">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono text-text-dim uppercase tracking-wider">
                    {lang === "hi" ? `परिवर्तन #${idx + 1}` : `Transformation #${idx + 1}`}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald/15 text-mint border border-emerald/30 text-xs font-bold">
                    <TrendingUp className="size-3" />
                    {item.stat}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-text-primary group-hover:text-emerald transition-colors">
                  {item.title}
                </h3>
              </div>

              {/* Before vs After Body */}
              <div className="p-6 space-y-5 flex-1 flex flex-col justify-around">
                {/* Before Box */}
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/25 space-y-2">
                  <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-xs uppercase tracking-wider">
                    <XCircle className="size-4 shrink-0" />
                    <span>{lang === "hi" ? "पहले (बिना राधे डिजिटल):" : "Before (Without Us):"}</span>
                  </div>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {item.before}
                  </p>
                </div>

                {/* Arrow Divider */}
                <div className="flex justify-center -my-1">
                  <div className="size-7 rounded-full bg-surface-elevated border border-surface-border flex items-center justify-center text-text-dim group-hover:text-emerald group-hover:border-emerald/40 transition-all shadow-sm">
                    ↓
                  </div>
                </div>

                {/* After Box */}
                <div className="p-4 rounded-2xl bg-emerald/10 border border-emerald/30 space-y-2 shadow-inner">
                  <div className="flex items-center gap-2 text-mint font-extrabold text-xs uppercase tracking-wider">
                    <CheckCircle2 className="size-4 shrink-0 text-emerald" />
                    <span>{lang === "hi" ? "बाद में (राधे डिजिटल के साथ):" : "After (With Radhey Digital):"}</span>
                  </div>
                  <p className="text-xs text-text-primary font-medium leading-relaxed">
                    {item.after}
                  </p>
                </div>
              </div>

              {/* Card Footer Action */}
              <div className="px-6 py-4 bg-surface-elevated/40 border-t border-surface-border text-center">
                <a
                  href="https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20to%20upgrade%20my%20business%20presence."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald hover:text-mint group-hover:underline"
                >
                  <span>{lang === "hi" ? "यह सुधार अपने बिज़नेस में पाएं" : "Get This Upgrade For Your Shop"}</span>
                  <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
