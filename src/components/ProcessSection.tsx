"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";

export function ProcessSection() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-28 bg-obsidian border-t border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald/20 bg-emerald/5 text-xs font-semibold text-emerald">
            {t.process.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight">
            {t.process.title}
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {t.process.subtitle}
          </p>
        </div>

        {/* 6 Steps Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {t.process.steps.map((step, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-surface-card border border-surface-border hover:border-emerald/40 transition-all duration-300 relative space-y-4 shadow-lg group"
            >
              {/* Step Number with Glowing Background */}
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black font-mono text-emerald group-hover:text-mint transition-colors">
                  {step.num}
                </span>
                <span className="size-2 rounded-full bg-emerald/40 group-hover:bg-emerald transition-colors" />
              </div>

              <div>
                <h3 className="text-base font-bold text-text-primary group-hover:text-emerald transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs text-text-muted leading-relaxed mt-2">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
