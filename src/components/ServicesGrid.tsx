"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { servicesData, ServiceItem } from "@/data/services";
import { MapPin, Globe, Search, ShoppingBag, MessageSquare, Bot, Cpu, FileSpreadsheet, Gauge, ArrowRight } from "lucide-react";
import { SpotlightCard } from "@/components/react-bits/SpotlightCard";

interface ServicesGridProps {
  showViewAll?: boolean;
}

export function ServicesGrid({ showViewAll = true }: ServicesGridProps) {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"all" | "growth" | "automation" | "technical">("all");

  const iconMap: Record<string, React.ReactNode> = {
    MapPin: <MapPin className="size-5 text-emerald" />,
    Globe: <Globe className="size-5 text-mint" />,
    Search: <Search className="size-5 text-emerald" />,
    ShoppingBag: <ShoppingBag className="size-5 text-mint" />,
    MessageSquare: <MessageSquare className="size-5 text-emerald" />,
    Bot: <Bot className="size-5 text-mint" />,
    Cpu: <Cpu className="size-5 text-emerald" />,
    FileSpreadsheet: <FileSpreadsheet className="size-5 text-mint" />,
    Gauge: <Gauge className="size-5 text-emerald" />,
  };

  const filteredServices = activeTab === "all"
    ? servicesData
    : servicesData.filter((s) => s.category === activeTab);

  return (
    <section className="py-20 md:py-28 bg-surface/30 border-t border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald/20 bg-emerald/5 text-xs font-semibold text-emerald">
            {t.services.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight">
            {t.services.title}
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {t.services.subtitle}
          </p>

          {/* Category Filter Pills */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "all"
                  ? "bg-emerald text-obsidian shadow-md"
                  : "bg-surface-card border border-surface-border text-text-muted hover:text-text-primary"
              }`}
            >
              {lang === "hi" ? "सभी सेवाएं (All)" : "All Services"}
            </button>
            <button
              onClick={() => setActiveTab("growth")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "growth"
                  ? "bg-emerald text-obsidian shadow-md"
                  : "bg-surface-card border border-surface-border text-text-muted hover:text-text-primary"
              }`}
            >
              {t.services.catA}
            </button>
            <button
              onClick={() => setActiveTab("automation")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "automation"
                  ? "bg-emerald text-obsidian shadow-md"
                  : "bg-surface-card border border-surface-border text-text-muted hover:text-text-primary"
              }`}
            >
              {t.services.catB}
            </button>
            <button
              onClick={() => setActiveTab("technical")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "technical"
                  ? "bg-emerald text-obsidian shadow-md"
                  : "bg-surface-card border border-surface-border text-text-muted hover:text-text-primary"
              }`}
            >
              {t.services.catC}
            </button>
          </div>
        </div>

        {/* Services Grid with Interactive Spotlight */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <SpotlightCard
              key={service.id}
              spotlightColor="rgba(16, 185, 129, 0.16)"
              className="p-6 rounded-2xl bg-surface-card border border-surface-border hover:border-emerald/40 transition-all duration-300 flex flex-col justify-between space-y-5 shadow-lg group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="size-11 rounded-xl bg-surface-elevated border border-surface-border flex items-center justify-center group-hover:scale-105 transition-transform">
                    {iconMap[service.icon] || <MapPin className="size-5 text-emerald" />}
                  </div>
                  {service.popular && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald/15 text-emerald text-[11px] font-bold border border-emerald/20">
                      {lang === "hi" ? "लोकप्रिय" : "Popular"}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-text-primary group-hover:text-emerald transition-colors">
                    {lang === "hi" ? service.titleHi : service.titleEn}
                  </h3>
                  <p className="text-xs text-mint font-medium mt-1">
                    {lang === "hi" ? service.taglineHi : service.taglineEn}
                  </p>
                  <p className="text-xs text-text-muted leading-relaxed mt-2.5">
                    {lang === "hi" ? service.descHi : service.descEn}
                  </p>
                </div>

                {/* Deliverables Checklist */}
                <div className="pt-2 border-t border-surface-border/60 space-y-1.5">
                  {(lang === "hi" ? service.deliverablesHi : service.deliverablesEn).slice(0, 3).map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-text-muted">
                      <span className="text-emerald font-bold">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-3 border-t border-surface-border">
                <Link
                  href={service.link}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald hover:text-mint transition-colors"
                >
                  <span>{lang === "hi" ? "विस्तृत विवरण देखें" : "Explore Details"}</span>
                  <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* View All Services Footer */}
        {showViewAll && (
          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-surface-border bg-surface-card hover:bg-surface-elevated text-text-primary text-xs font-bold transition-colors"
            >
              <span>{t.services.exploreDetails}</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
