"use client";

import React, { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { portfolioData } from "@/data/portfolio";
import { CheckCircle2, MapPin, Sparkles, TrendingUp } from "lucide-react";

export function PortfolioSection() {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Retail", "Healthcare", "Education", "Food & Dining"];

  const filteredItems = selectedCategory === "All"
    ? portfolioData
    : portfolioData.filter((item) => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-obsidian border-t border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald/20 bg-emerald/5 text-xs font-semibold text-emerald">
            <Sparkles className="size-3 text-emerald" />
            <span>{t.portfolio.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight">
            {t.portfolio.title}
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {t.portfolio.subtitle}
          </p>

          {/* Filter Pills */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? "bg-emerald text-obsidian shadow-md"
                    : "bg-surface-card border border-surface-border text-text-muted hover:text-text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-3xl bg-surface-card border border-surface-border hover:border-emerald/40 transition-all duration-300 space-y-5 shadow-xl flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-emerald/10 border border-emerald/20 text-xs font-semibold text-mint">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-mint border border-emerald/30 px-2.5 py-0.5 rounded-full bg-emerald/15">
                    <TrendingUp className="size-3" />
                    {item.highlightStat}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-text-primary group-hover:text-emerald transition-colors">
                    {lang === "hi" ? item.titleHi : item.titleEn}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-text-muted mt-1 font-medium">
                    <span>{lang === "hi" ? item.clientTypeHi : item.clientTypeEn}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-text-dim">
                      <MapPin className="size-3 text-emerald" />
                      {lang === "hi" ? item.locationHi : item.locationEn}
                    </span>
                  </div>
                </div>

                {/* Challenge & Solution */}
                <div className="space-y-3 pt-2 text-xs">
                  <div className="p-3.5 rounded-xl bg-surface-elevated border border-surface-border">
                    <span className="font-bold text-rose-400 block mb-1">
                      {lang === "hi" ? "समस्या (Challenge):" : "Challenge:"}
                    </span>
                    <p className="text-text-muted leading-relaxed">
                      {lang === "hi" ? item.challengeHi : item.challengeEn}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-surface-elevated border border-surface-border">
                    <span className="font-bold text-emerald block mb-1">
                      {lang === "hi" ? "समाधान (Solution):" : "Solution:"}
                    </span>
                    <p className="text-text-muted leading-relaxed">
                      {lang === "hi" ? item.solutionHi : item.solutionEn}
                    </p>
                  </div>
                </div>

                {/* Measurable Results */}
                <div className="space-y-1.5 pt-2">
                  <p className="text-xs font-bold text-text-primary uppercase tracking-wider mb-2">
                    {lang === "hi" ? "मुख्य परिणाम (Results):" : "Measurable Impact:"}
                  </p>
                  {(lang === "hi" ? item.resultsHi : item.resultsEn).map((res, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-text-primary">
                      <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
                      <span>{res}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags and CTA */}
              <div className="pt-4 border-t border-surface-border flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[10px] px-2 py-0.5 rounded-md bg-surface-elevated text-text-dim border border-surface-highlight"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <a
                  href={`https://wa.me/919415848436?text=${encodeURIComponent(
                    `Hello Radhey Digital, I saw the case study for ${item.titleEn} and want similar results for my business.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-emerald hover:text-mint inline-flex items-center gap-1"
                >
                  <span>{lang === "hi" ? "ऐसा सेटअप पाएं →" : "Get Similar Setup →"}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
