"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { ShieldCheck, UserCheck, CheckCircle2, MapPin, Zap } from "lucide-react";
import { SpotlightCard } from "@/components/react-bits/SpotlightCard";

export function TrustSection() {
  const { lang, t } = useLanguage();

  const iconMap: Record<string, React.ReactNode> = {
    ShieldCheck: <ShieldCheck className="size-6 text-emerald" />,
    UserCheck: <UserCheck className="size-6 text-mint" />,
    CheckCircle: <CheckCircle2 className="size-6 text-emerald" />,
    MapPin: <MapPin className="size-6 text-mint" />,
  };

  const statBadges = [
    lang === "hi" ? "अनुकूलित योजना" : "Tailored Plans",
    lang === "hi" ? "सीधा फाउंडर" : "Direct Founder",
    lang === "hi" ? "24-48 घंटे" : "24-48h Speed",
    lang === "hi" ? "100% सटीक" : "Total Accuracy",
  ];

  return (
    <section className="py-16 md:py-24 bg-surface/40 border-y border-surface-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald/20 bg-emerald/5 text-xs font-semibold text-emerald">
            <Zap className="size-3 text-emerald" />
            <span>{t.trust.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
            {t.trust.title}
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {t.trust.subtitle}
          </p>
        </div>

        {/* 4 Trust Cards with Spotlight Interactive Effect */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.trust.cards.map((card, idx) => (
            <SpotlightCard
              key={idx}
              spotlightColor="rgba(16, 185, 129, 0.18)"
              className="p-6 rounded-2xl bg-surface-card border border-surface-border hover:border-emerald/40 hover:bg-surface-elevated/70 transition-all duration-300 space-y-4 group shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="size-12 rounded-xl bg-surface-elevated border border-surface-highlight flex items-center justify-center group-hover:scale-105 group-hover:border-emerald/40 transition-all shadow-inner">
                    {iconMap[card.icon] || <ShieldCheck className="size-6 text-emerald" />}
                  </div>
                  <span className="text-[11px] font-semibold text-mint/80 bg-emerald/10 border border-emerald/20 px-2 py-0.5 rounded-full">
                    {statBadges[idx]}
                  </span>
                </div>
                <h3 className="text-base font-bold text-text-primary group-hover:text-emerald transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs text-text-muted leading-relaxed">
                  {card.desc}
                </p>
              </div>

              <div className="pt-2 border-t border-surface-border/50 text-[11px] text-text-dim flex items-center gap-1.5 font-medium">
                <span className="size-1.5 rounded-full bg-emerald" />
                <span>{lang === "hi" ? "राधे डिजिटल वादा" : "Radhey Digital Standard"}</span>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
