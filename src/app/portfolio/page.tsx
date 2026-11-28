"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { PortfolioSection } from "@/components/PortfolioSection";
import { Code2, ExternalLink } from "lucide-react";

export default function PortfolioPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-obsidian min-h-screen">
      <section className="pt-16 pb-12 border-b border-surface-border text-center max-w-4xl mx-auto px-4 space-y-4">
        <span className="text-xs font-bold text-mint uppercase tracking-wider">
          {lang === "hi" ? "कार्य मॉडल एवं केस स्टडीज" : "Case Studies & Work Models"}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight">
          {lang === "hi"
            ? "स्थानीय व्यवसायों के लिए तैयार किए गए कार्य मॉडल"
            : "Proven Digital Presence Models for Local Businesses"}
        </h1>
        <p className="text-sm text-text-muted max-w-2xl mx-auto leading-relaxed">
          {lang === "hi"
            ? "पारदर्शी और स्पष्ट डेमो केस स्टडीज, जो दिखाती हैं कि हम रिटेल, स्वास्थ्य, शिक्षा और खानपान के व्यवसायों को कैसे डिजिटल पहचान दिलाते हैं।"
            : "Transparent real-world modeled architectures showcasing how we structure presence for retail, clinics, and coaching institutes."}
        </p>
      </section>

      <PortfolioSection />

      {/* Developer & Automation Portfolio Callout */}
      <section className="py-16 max-w-5xl mx-auto px-4 border-t border-surface-border">
        <div className="rounded-3xl bg-surface-card border border-emerald/30 p-8 sm:p-10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-emerald/10 blur-[80px] rounded-full pointer-events-none" />
          <div className="flex items-start gap-4 relative z-10">
            <div className="size-12 rounded-2xl bg-emerald/10 border border-emerald/20 flex items-center justify-center shrink-0 mt-1">
              <Code2 className="size-6 text-emerald" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-mint mb-1">
                <span>{lang === "hi" ? "कस्टम सॉफ्टवेयर व ऑटोमेशन" : "Engineering & Custom Systems"}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-text-primary">
                {lang === "hi"
                  ? "कस्टम सॉफ्टवेयर या ऑटोमेशन समाधान की तलाश है?"
                  : "Looking for Custom Software, Web Apps or Automation?"}
              </h3>
              <p className="text-xs sm:text-sm text-text-muted mt-1 leading-relaxed max-w-xl">
                {lang === "hi"
                  ? "फाउंडर अवनीश कुमार (Software Developer & Automation Engineer) का लाइव पर्सनल पोर्टफोलियो देखें, जहाँ आधुनिक वेब ऐप्स और ऑटोमेशन सिस्टम्स प्रदर्शित हैं।"
                  : "Explore founder Awanish Kumar's Software Developer & Automation Engineer portfolio showcasing production web applications, automation pipelines, and engineering projects."}
              </p>
            </div>
          </div>
          <div className="shrink-0 relative z-10 w-full md:w-auto">
            <a
              href="https://jordan9.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Awanish Kumar — Software Developer & Automation Engineer Portfolio"
              className="inline-flex items-center justify-center gap-2 w-full md:w-auto px-6 py-3 rounded-2xl bg-emerald hover:bg-emerald/90 text-obsidian font-bold text-sm shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all hover:scale-105 active:scale-95"
            >
              <span>{lang === "hi" ? "डेवलपर पोर्टफोलियो देखें" : "View Developer Portfolio"}</span>
              <ExternalLink className="size-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
