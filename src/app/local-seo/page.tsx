"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { Search, MapPin, CheckCircle2, MessageSquare, Compass, ShieldCheck } from "lucide-react";

export default function LocalSeoPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-obsidian min-h-screen">
      <section className="pt-16 pb-20 border-b border-surface-border text-center max-w-4xl mx-auto px-4 space-y-5">
        <div className="flex items-center justify-center gap-2 text-xs text-text-muted mb-2">
          <Link href="/services" className="hover:text-emerald transition-colors">
            ← {lang === "hi" ? "सभी सेवाएं" : "All Services"}
          </Link>
          <span>/</span>
          <span className="text-mint font-semibold">Local SEO</span>
        </div>

        <span className="text-xs font-bold text-mint uppercase tracking-wider">
          {lang === "hi" ? "लोकल सर्च एवं गूगल मैप्स SEO" : "Local SEO & Map Discovery"}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight leading-tight">
          {lang === "hi" ? (
            <>
              जब ग्राहक आपके शहर में सर्च करें,{" "}
              <span className="text-emerald">तो आपकी दुकान सबसे पहले मिले।</span>
            </>
          ) : (
            <>
              Dominate Local Searches in Your Area with{" "}
              <span className="text-emerald">Compliant Local SEO.</span>
            </>
          )}
        </h1>
        <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-2xl mx-auto">
          {lang === "hi"
            ? "'दुकान नियर मी', 'बेस्ट क्लिनिक इन लखनऊ' जैसी खोजों में अपनी दुकान को गूगल के नियमों के तहत सबसे आगे लाने की रणनीति।"
            : "Target genuine Indian local search phrases like 'near me', local areas, and city markets with structured local data."}
        </p>

        <div className="pt-2 flex justify-center gap-4">
          <a
            href="https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20to%20improve%20my%20local%20SEO."
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 rounded-xl bg-emerald text-obsidian font-extrabold text-sm flex items-center gap-2 shadow-lg hover:bg-emerald/90 transition-all active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
          >
            <MessageSquare className="size-4" />
            <span>{lang === "hi" ? "लोकल SEO सलाह लें" : "Get Local SEO Consultation"}</span>
          </a>
        </div>
      </section>

      {/* Local Search Strategy Breakdown */}
      <section className="py-16 max-w-5xl mx-auto px-4 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3 shadow-lg">
            <Compass className="size-6 text-emerald" />
            <h3 className="text-base font-bold text-text-primary">
              {lang === "hi" ? "1. प्राकृतिक भारतीय खोजें" : "1. Natural Search Queries"}
            </h3>
            <p className="text-xs text-text-muted leading-relaxed">
              {lang === "hi"
                ? "'Google Maps par shop kaise dale', 'दुकान का पता', 'शॉप नियर मी' जैसे वास्तविक शब्दों को आपकी प्रोफाइल और पेज से जोड़ते हैं।"
                : "Targeting actual search phrases used by Indian consumers looking for nearby solutions."}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3 shadow-lg">
            <Search className="size-6 text-mint" />
            <h3 className="text-base font-bold text-text-primary">
              {lang === "hi" ? "2. NAP डेटा की समानता" : "2. NAP Consistency"}
            </h3>
            <p className="text-xs text-text-muted leading-relaxed">
              {lang === "hi"
                ? "Name, Address, Phone हर जगह एक जैसा होना चाहिए। किसी भी भिन्नता से गूगल का विश्वास कम होता है। हम इसे 100% एकरूप करते हैं।"
                : "Ensuring exact Name, Address, and Phone consistency across Google, your website, and local directories."}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3 shadow-lg">
            <ShieldCheck className="size-6 text-emerald" />
            <h3 className="text-base font-bold text-text-primary">
              {lang === "hi" ? "3. लोकल स्कीमा स्ट्रक्चर" : "3. Schema.org Structured Data"}
            </h3>
            <p className="text-xs text-text-muted leading-relaxed">
              {lang === "hi"
                ? "गूगल के सर्च इंजन बॉट को समझने के लिए आपकी वेबसाइट में आधुनिक JSON-LD लोकल बिज़नेस कोड लगाते हैं।"
                : "Injecting valid Schema.org LocalBusiness structured data so search engines index your business accurately."}
            </p>
          </div>
        </div>

        {/* 6-Point Local SEO Health Checklist */}
        <div className="p-8 rounded-3xl bg-surface-card border border-surface-border space-y-6 shadow-xl">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold text-mint uppercase tracking-wider">
              {lang === "hi" ? "त्वरित स्व-परीक्षण" : "Quick Self-Audit"}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-text-primary">
              {lang === "hi" ? "आपकी दुकान का लोकल SEO स्कोर क्या है?" : "What is Your Local Business SEO Health Score?"}
            </h3>
            <p className="text-xs text-text-muted">
              {lang === "hi"
                ? "यदि इनमें से 2 से अधिक बिंदुओं पर 'नहीं' है, तो आपकी दुकान को तुरंत प्रोफाइल ऑप्टिमाइजेशन की ज़रूरत है।"
                : "If you answered 'No' to 2 or more of these criteria, your business is actively losing nearby walk-in buyers."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-surface-elevated border border-surface-border flex items-start gap-3">
              <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-text-primary block">{lang === "hi" ? "सटीक गेट पिन" : "Accurate Gate Pin"}</span>
                <span className="text-text-muted">{lang === "hi" ? "गूगल मैप्स नेविगेशन सीधे दुकान के गेट पर रुकता है।" : "GPS navigation directs drivers straight to your actual front door."}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface-elevated border border-surface-border flex items-start gap-3">
              <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-text-primary block">{lang === "hi" ? "सत्यापित प्रोफाइल बैज" : "Official Verification Badge"}</span>
                <span className="text-text-muted">{lang === "hi" ? "प्रोफाइल पर नीला या हरा टिक मार्क मौजूद है।" : "Profile has official Google verification confirmed."}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface-elevated border border-surface-border flex items-start gap-3">
              <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-text-primary block">{lang === "hi" ? "साइनबोर्ड की असली फोटो" : "Storefront Signboard"}</span>
                <span className="text-text-muted">{lang === "hi" ? "दुकान के बाहर लगे बोर्ड की साफ तस्वीर अपलोड है।" : "Clear high-res exterior photo showing your registered name."}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface-elevated border border-surface-border flex items-start gap-3">
              <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-text-primary block">{lang === "hi" ? "सही चालू समय (Hours)" : "Accurate Hours"}</span>
                <span className="text-text-muted">{lang === "hi" ? "दुकान खुलने व बंद होने का समय सही है।" : "Regular opening & closing times are up-to-date."}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface-elevated border border-surface-border flex items-start gap-3">
              <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-text-primary block">{lang === "hi" ? "10+ असली स्थानीय रिव्यू" : "10+ Verified Reviews"}</span>
                <span className="text-text-muted">{lang === "hi" ? "सच्चे ग्राहकों की 4.5+ स्टार रेटिंग मौजूद है।" : "Over 10 genuine reviews with 4.5+ star rating."}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface-elevated border border-surface-border flex items-start gap-3">
              <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-text-primary block">{lang === "hi" ? "डायरेक्ट व्हाट्सएप लिंक" : "Direct WhatsApp Click"}</span>
                <span className="text-text-muted">{lang === "hi" ? "ग्राहक एक क्लिक में व्हाट्सएप पर संपर्क कर सकते हैं।" : "Instant one-tap WhatsApp messaging active."}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 text-center">
            <a
              href="https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20a%20free%20Local%20SEO%20audit."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald text-obsidian font-bold text-xs shadow-lg hover:bg-emerald/90 transition-all active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
            >
              <MessageSquare className="size-4" />
              <span>{lang === "hi" ? "मुफ्त 10-पॉइंट SEO ऑडिट करवाएं" : "Claim Free 10-Point Local Audit"}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
