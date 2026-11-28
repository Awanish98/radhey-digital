"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { PricingSection } from "@/components/PricingSection";
import { FaqSection } from "@/components/FaqSection";

export default function PricingPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-obsidian min-h-screen">
      <section className="pt-16 pb-8 border-b border-surface-border text-center max-w-4xl mx-auto px-4 space-y-4">
        <span className="text-xs font-bold text-mint uppercase tracking-wider">
          {lang === "hi" ? "कार्य योजनाएं" : "Growth Plans"}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight">
          {lang === "hi"
            ? "स्थानीय व्यापारियों के लिए संरचित योजनाएं"
            : "Structured Plans for Local Businesses"}
        </h1>
        <p className="text-sm text-text-muted max-w-2xl mx-auto leading-relaxed">
          {lang === "hi"
            ? "दुकानों, क्लिनिक्स और कोचिंग संस्थानों के लिए परिणाम-उन्मुख डिजिटल समाधान। हर कार्य की पूरी स्पष्टता और चरणबद्ध डिलीवरी।"
            : "Deliverable-focused digital growth plans tailored for local shops, clinics, and emerging businesses."}
        </p>
      </section>

      <PricingSection />
      <FaqSection />
    </div>
  );
}
