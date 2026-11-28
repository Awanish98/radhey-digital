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
          {lang === "hi" ? "स्पष्ट व पारदर्शी मूल्य" : "Transparent Pricing"}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight">
          {lang === "hi"
            ? "किफायती पैकेज, बिना किसी छुपे शुल्क के"
            : "Honest Packages with No Hidden Charges"}
        </h1>
        <p className="text-sm text-text-muted max-w-2xl mx-auto leading-relaxed">
          {lang === "hi"
            ? "छोटे दुकानदारों और स्थानीय उद्यमों के लिए विशेष शुरुआती प्लान। हर काम का पक्का बिल और स्पष्ट विवरण।"
            : "Accessible introductory pricing tailored for local shops and emerging businesses."}
        </p>
      </section>

      <PricingSection />
      <FaqSection />
    </div>
  );
}
