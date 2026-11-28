"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { ContactSection } from "@/components/ContactSection";
import Image from "next/image";

export default function ContactPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-obsidian min-h-screen">
      <section className="pt-16 pb-8 border-b border-surface-border text-center max-w-4xl mx-auto px-4 space-y-4">
        <span className="text-xs font-bold text-mint uppercase tracking-wider">
          {lang === "hi" ? "सीधा संपर्क" : "Direct Contact"}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight">
          {lang === "hi"
            ? "आइए, मिलकर आपके बिज़नेस को आगे बढ़ाएं"
            : "Let's Scale Your Local Business Together"}
        </h1>
        <p className="text-sm text-text-muted max-w-2xl mx-auto leading-relaxed">
          {lang === "hi"
            ? "मुफ्त बिज़नेस ऑडिट के लिए फॉर्म भरें या नीचे दिए गए QR कोड को स्कैन करके सीधे व्हाट्सएप पर बात करें।"
            : "Fill out the consultation form or scan the QR code to chat directly with founder Awanish Kumar on WhatsApp."}
        </p>
      </section>

      <ContactSection />

      {/* QR Code Quick Scan Section */}
      <section className="py-16 bg-surface/30 border-t border-surface-border text-center">
        <div className="max-w-md mx-auto px-4 space-y-4">
          <h3 className="text-base font-bold text-text-primary">
            {lang === "hi" ? "फोन कैमरे से तुरंत स्कैन करें" : "Instant Mobile Camera Scan"}
          </h3>
          <div className="p-3 bg-white rounded-2xl w-48 h-48 mx-auto shadow-2xl flex items-center justify-center">
            <Image
              src="/qr/whatsapp-qr.png"
              alt="Radhey Digital WhatsApp QR Code"
              width={180}
              height={180}
              className="w-full h-full object-contain"
            />
          </div>
          <p className="text-xs text-text-muted">
            {lang === "hi"
              ? "सीधा व्हाट्सएप चैट: +91 94158 48436"
              : "Direct WhatsApp Line: +91 94158 48436"}
          </p>
        </div>
      </section>
    </div>
  );
}
