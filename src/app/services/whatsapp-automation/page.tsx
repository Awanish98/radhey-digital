"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { MessageSquare, Bot, Clock, Zap, CheckCircle2, Phone, ArrowRight } from "lucide-react";

export default function WhatsappAutomationPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-obsidian min-h-screen">
      <section className="pt-16 pb-20 border-b border-surface-border text-center max-w-4xl mx-auto px-4 space-y-6">
        <div className="flex items-center justify-center gap-2 text-xs text-text-muted mb-2">
          <Link href="/services" className="hover:text-emerald transition-colors">
            ← {lang === "hi" ? "सभी सेवाएं" : "All Services"}
          </Link>
          <span>/</span>
          <span className="text-mint font-semibold">WhatsApp AI Automation</span>
        </div>

        <span className="text-xs font-bold text-mint uppercase tracking-wider">
          {lang === "hi" ? "AI एवं व्हाट्सएप ऑटोमेशन" : "AI & WhatsApp Business Automation"}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight leading-tight">
          {lang === "hi" ? (
            <>
              दुकान बंद होने पर भी ग्राहक का जवाब,{" "}
              <span className="text-emerald">WhatsApp ऑटोमेशन से 24/7 चालू।</span>
            </>
          ) : (
            <>
              Never Miss a Customer Inquiry With{" "}
              <span className="text-emerald">24/7 WhatsApp AI Automation.</span>
            </>
          )}
        </h1>
        <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-2xl mx-auto">
          {lang === "hi"
            ? "ग्राहकों के सवालों के तुरंत ऑटो-रिप्लाई, कैटलॉग लिंक्स, क्लिनिक अपॉइंटमेंट और ऑर्डर मैनेजमेंट बिना किसी मैन्युअल झंझट के।"
            : "Instant automated greetings, interactive catalog buttons, appointment bookings, and zero manual repetitive messaging."}
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20to%20automate%20my%20WhatsApp%20business."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
          >
            <MessageSquare className="size-4 shrink-0" />
            <span>{lang === "hi" ? "व्हाट्सएप ऑटोमेशन डेमो लें" : "Get Automation Demo"}</span>
          </a>
        </div>
      </section>

      {/* Use Cases Grid */}
      <section className="py-16 max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3">
          <Clock className="size-6 text-emerald" />
          <h3 className="text-base font-bold text-text-primary">
            {lang === "hi" ? "24/7 ऑटोमैटिक रिप्लाई" : "Instant Welcome Replies"}
          </h3>
          <p className="text-xs text-text-muted leading-relaxed">
            {lang === "hi"
              ? "जब कोई नया ग्राहक मैसेज करे, तो उसे तुरंत दुकान का समय, लोकेशन लिंक और मुख्य सेवाओं की सूची मिल जाती है।"
              : "Greet every new customer instantly with your working hours, Google Maps link, and top services."}
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3">
          <Bot className="size-6 text-mint" />
          <h3 className="text-base font-bold text-text-primary">
            {lang === "hi" ? "स्मार्ट कीवर्ड बॉट" : "Interactive Menu Buttons"}
          </h3>
          <p className="text-xs text-text-muted leading-relaxed">
            {lang === "hi"
              ? "'रेट', 'समय', 'पता' या 'अपॉइंटमेंट' टाइप करते ही पहले से तैयार सटीक जवाब ग्राहक को मिल जाता है।"
              : "Customers tap buttons to see pricing, directions, or book appointments without waiting for staff."}
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3">
          <Zap className="size-6 text-emerald" />
          <h3 className="text-base font-bold text-text-primary">
            {lang === "hi" ? "गूगल शीट में रिकॉर्ड" : "Google Sheets Sync"}
          </h3>
          <p className="text-xs text-text-muted leading-relaxed">
            {lang === "hi"
              ? "आने वाले हर ग्राहक का नाम, नंबर और मांग अपने आप आपकी एक्सेल या गूगल शीट में दर्ज हो जाती है।"
              : "Every customer phone number and inquiry automatically syncs into your private spreadsheet."}
          </p>
        </div>
      </section>

      {/* Automation Engineer Callout */}
      <section className="py-12 max-w-4xl mx-auto px-4">
        <div className="rounded-2xl bg-surface-card border border-emerald/30 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="size-11 rounded-xl bg-emerald/10 border border-emerald/20 flex items-center justify-center shrink-0">
              <Bot className="size-5 text-emerald" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-text-primary">
                {lang === "hi"
                  ? "कस्टम ऑटोमेशन व बॉट इंजीनियरिंग"
                  : "Custom Python & AI Automation Pipelines"}
              </h4>
              <p className="text-xs text-text-muted mt-0.5">
                {lang === "hi"
                  ? "ऑटोमेशन इंजीनियर अवनीश कुमार द्वारा आर्किटेक्ट किए गए कस्टम वर्कफ़्लोज़।"
                  : "Engineered by founder & automation engineer Awanish Kumar."}
              </p>
            </div>
          </div>
          <a
            href="https://jordan9.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Awanish Kumar — Automation Engineer Portfolio"
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-elevated hover:bg-emerald/10 border border-emerald/30 text-emerald text-xs font-semibold transition-all hover:border-emerald"
          >
            <span>{lang === "hi" ? "ऑटोमेशन पोर्टफोलियो देखें" : "View Automation Portfolio"}</span>
            <ArrowRight className="size-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
