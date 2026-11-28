"use client";

import React, { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { faqData } from "@/data/faq";
import { ChevronDown } from "lucide-react";

export function FaqSection() {
  const { lang, t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(faqData[0].id);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 md:py-28 bg-surface/30 border-t border-surface-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald/20 bg-emerald/5 text-xs font-semibold text-emerald">
            {t.faq.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
            {t.faq.title}
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {t.faq.subtitle}
          </p>
        </div>

        {/* Accordion Container */}
        <div className="mt-12 space-y-4">
          {faqData.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-surface-border hover:border-emerald/30 bg-surface-card overflow-hidden transition-all shadow-md"
              >
                <button
                  onClick={() => toggle(item.id)}
                  id={`faq-btn-${item.id}`}
                  aria-controls={`faq-panel-${item.id}`}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 hover:bg-surface-elevated/50 transition-colors focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
                >
                  <span className="text-sm sm:text-base font-bold text-text-primary">
                    {lang === "hi" ? item.questionHi : item.questionEn}
                  </span>
                  <ChevronDown
                    className={`size-5 text-emerald shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${item.id}`}
                    className="px-6 pb-6 pt-1 text-xs sm:text-sm text-text-muted leading-relaxed border-t border-surface-border/40 bg-surface-elevated/30 animate-in fade-in duration-150"
                  >
                    {lang === "hi" ? item.answerHi : item.answerEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
