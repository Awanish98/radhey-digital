"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { Globe, CheckCircle2, MessageSquare, Phone, ArrowRight, Shield, Zap, Smartphone } from "lucide-react";

export default function WebsiteDevelopmentPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-obsidian min-h-screen">
      <section className="pt-16 pb-20 border-b border-surface-border text-center max-w-4xl mx-auto px-4 space-y-6">
        <div className="flex items-center justify-center gap-2 text-xs text-text-muted mb-2">
          <Link href="/services" className="hover:text-emerald transition-colors">
            ← {lang === "hi" ? "सभी सेवाएं" : "All Services"}
          </Link>
          <span>/</span>
          <span className="text-mint font-semibold">Websites & Web Apps</span>
        </div>

        <span className="text-xs font-bold text-mint uppercase tracking-wider">
          {lang === "hi" ? "वेबसाइट एवं वेब ऐप्लिकेशन" : "Websites & Web Applications"}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight leading-tight">
          {lang === "hi" ? (
            <>
              आपके बिज़नेस की खुद की वेबसाइट,{" "}
              <span className="text-emerald">सुपरफास्ट और मोबाइल-फ्रेंडली।</span>
            </>
          ) : (
            <>
              High-Converting Websites Built for{" "}
              <span className="text-emerald">Speed & Local Customers.</span>
            </>
          )}
        </h1>
        <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-2xl mx-auto">
          {lang === "hi"
            ? "Next.js और React से निर्मित वेबसाइट्स जो भारतीय 4G/5G फोन पर 1.5 सेकंड में खुलती हैं और सीधा व्हाट्सएप इंक्वायरी लाती हैं।"
            : "Next.js & React-powered web pages loading under 1.5 seconds on Indian mobile networks with direct WhatsApp & Call triggers."}
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20to%20build%20a%20website%20for%20my%20business."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
          >
            <MessageSquare className="size-4 shrink-0" />
            <span>{lang === "hi" ? "वेबसाइट के लिए बात करें" : "Discuss Website Project"}</span>
          </a>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-surface-border bg-surface-card hover:bg-surface-elevated text-text-primary font-bold text-sm transition-all text-center active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
          >
            {lang === "hi" ? "कोटेशन मांगें" : "Request Custom Quote"}
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3">
          <Smartphone className="size-6 text-emerald" />
          <h3 className="text-base font-bold text-text-primary">
            {lang === "hi" ? "100% मोबाइल रेस्पॉन्सिव" : "Mobile-First Architecture"}
          </h3>
          <p className="text-xs text-text-muted leading-relaxed">
            {lang === "hi"
              ? "भारत में 90% ग्राहक फोन पर वेबसाइट देखते हैं। हमारा डिज़ाइन हर स्क्रीन (360px से 1920px) पर परफेक्ट दिखता है।"
              : "Designed mobile-first from 360px smartphones to 4K desktop screens."}
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3">
          <Zap className="size-6 text-mint" />
          <h3 className="text-base font-bold text-text-primary">
            {lang === "hi" ? "सुपरफास्ट लोडिंग स्पीड" : "Sub-1.5s Fast Loading"}
          </h3>
          <p className="text-xs text-text-muted leading-relaxed">
            {lang === "hi"
              ? "Next.js और Tailwind CSS का उपयोग कर वेबसाइट को इतना हल्का बनाते हैं कि कम इंटरनेट में भी तुरंत खुले।"
              : "Optimized bundle sizes, responsive WebP images, and CDN caching across India."}
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3">
          <MessageSquare className="size-6 text-emerald" />
          <h3 className="text-base font-bold text-text-primary">
            {lang === "hi" ? "व्हाट्सएप व कॉल इंटीग्रेशन" : "Instant WhatsApp Connect"}
          </h3>
          <p className="text-xs text-text-muted leading-relaxed">
            {lang === "hi"
              ? "ग्राहक को कोई फॉर्म ढूंढने की ज़रूरत नहीं। हर पेज पर सीधा व्हाट्सएप और कॉल बटन होता है।"
              : "Single-tap pre-filled WhatsApp click-to-chat links embedded on every page."}
          </p>
        </div>
      </section>

      {/* Developer Engineering Banner */}
      <section className="py-12 max-w-4xl mx-auto px-4">
        <div className="rounded-2xl bg-surface-card border border-emerald/30 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="size-11 rounded-xl bg-emerald/10 border border-emerald/20 flex items-center justify-center shrink-0">
              <Globe className="size-5 text-emerald" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-text-primary">
                {lang === "hi"
                  ? "सॉफ्टवेयर एवं वेब आर्किटेक्चर विशेषज्ञता"
                  : "Engineered with Modern Web Standards"}
              </h4>
              <p className="text-xs text-text-muted mt-0.5">
                {lang === "hi"
                  ? "फाउंडर एवं सॉफ्टवेयर डेवलपर अवनीश कुमार द्वारा सीधे कोडित और अनुकूलित।"
                  : "Crafted directly by founder & software developer Awanish Kumar."}
              </p>
            </div>
          </div>
          <a
            href="https://jordan9.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Awanish Kumar — Software Developer Portfolio"
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-elevated hover:bg-emerald/10 border border-emerald/30 text-emerald text-xs font-semibold transition-all hover:border-emerald"
          >
            <span>{lang === "hi" ? "डेवलपर प्रोफाइल देखें" : "View Developer Profile"}</span>
            <ArrowRight className="size-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
