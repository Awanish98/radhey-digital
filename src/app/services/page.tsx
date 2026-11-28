"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { ServicesGrid } from "@/components/ServicesGrid";
import { ArrowRight, MessageSquare, Phone } from "lucide-react";

export default function ServicesPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Header Banner */}
      <section className="pt-16 pb-16 border-b border-surface-border text-center max-w-4xl mx-auto px-4">
        <span className="text-xs font-bold text-mint uppercase tracking-wider">
          {lang === "hi" ? "व्यापक डिजिटल समाधान" : "Comprehensive Solutions"}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight mt-3">
          {lang === "hi"
            ? "स्थानीय व्यापार के लिए हर ज़रूरी डिजिटल सेवा"
            : "Every Digital Service Your Local Business Needs"}
        </h1>
        <p className="text-sm sm:text-base text-text-muted mt-4 max-w-2xl mx-auto leading-relaxed">
          {lang === "hi"
            ? "Google Maps प्रोफाइल और वेबसाइट निर्माण से लेकर WhatsApp AI ऑटोमेशन और डेटा क्लीनिंग तक।"
            : "From Google Maps visibility and fast websites to WhatsApp AI automation and clean business data."}
        </p>
      </section>

      {/* Services Grid Component */}
      <ServicesGrid showViewAll={false} />

      {/* Direct Contact Banner */}
      <section className="py-16 bg-surface-card border-t border-surface-border text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-4">
          <h3 className="text-xl font-bold text-text-primary">
            {lang === "hi" ? "समझ नहीं आ रहा कि कौन सी सेवा आपके लिए सही है?" : "Unsure Which Service Fits Your Business Best?"}
          </h3>
          <p className="text-xs text-text-muted">
            {lang === "hi"
              ? "फाउंडर अवनीश कुमार से सीधे व्हाट्सएप या फोन पर 5 मिनट बात करें। हम आपकी ज़रूरत के अनुसार सही समाधान बताएंगे।"
              : "Speak directly with founder Awanish Kumar for 5 minutes. We will recommend the exact solution for your business stage."}
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/919415848436"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
            >
              <MessageSquare className="size-4 shrink-0" />
              <span>{lang === "hi" ? "व्हाट्सएप परामर्श" : "WhatsApp Consultation"}</span>
            </a>
            <a
              href="tel:+919415848436"
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-surface-border bg-surface-elevated hover:bg-surface-highlight text-text-primary font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
            >
              <Phone className="size-4 text-emerald shrink-0" />
              <span>+91 94158 48436</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
