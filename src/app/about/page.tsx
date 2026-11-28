"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import { User, Phone, MessageSquare, ShieldCheck, Target, Heart, CheckCircle2, Code2, ExternalLink } from "lucide-react";

export default function AboutPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Hero Header */}
      <section className="pt-16 pb-20 border-b border-surface-border text-center max-w-4xl mx-auto px-4 space-y-5">
        <span className="text-xs font-bold text-mint uppercase tracking-wider">
          {lang === "hi" ? "हमारे बारे में" : "About Radhey Digital"}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight leading-tight">
          {lang === "hi" ? (
            <>
              भारतीय स्थानीय व्यापारियों के लिए एक{" "}
              <span className="text-emerald">विश्वसनीय और ईमानदार डिजिटल साथी।</span>
            </>
          ) : (
            <>
              An Honest, Technology-Driven Digital Partner for{" "}
              <span className="text-emerald">Indian Local Businesses.</span>
            </>
          )}
        </h1>
        <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-2xl mx-auto">
          {lang === "hi"
            ? "Radhey Digital की शुरुआत एक स्पष्ट उद्देश्य के साथ हुई: छोटे दुकानदारों, डॉक्टरों और उद्यमियों को बिना किसी छलावे के सही तकनीकी मार्गदर्शन और परिणाम देना।"
            : "Radhey Digital was founded with one clear mission: to bring local shop owners, clinics, and entrepreneurs online with genuine technical integrity."}
        </p>
      </section>

      {/* Founder Profile Section */}
      <section className="py-16 md:py-24 max-w-5xl mx-auto px-4">
        <div className="rounded-3xl bg-surface-card border border-surface-border p-8 sm:p-12 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Avatar Graphic */}
          <div className="md:col-span-4 flex justify-center">
            <div className="w-64 rounded-3xl bg-surface-elevated border-2 border-emerald/40 p-6 shadow-2xl flex flex-col items-center justify-center text-center space-y-3 relative group hover:border-emerald transition-all">
              <div className="relative size-24 rounded-2xl overflow-hidden border-2 border-emerald/50 p-1 bg-surface-card shadow-lg">
                <Image
                  src="/brand/social-avatar.png"
                  alt="Awanish Kumar - Founder & Lead Developer Radhey Digital"
                  width={96}
                  height={96}
                  className="w-full h-full object-cover rounded-xl"
                />
                <span className="absolute bottom-1 right-1 size-3.5 rounded-full bg-emerald border-2 border-surface-card" title="Verified Founder & Developer" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-text-primary flex items-center justify-center gap-1.5">
                  <span>Awanish Kumar</span>
                  <CheckCircle2 className="size-4 text-emerald" />
                </h3>
                <p className="text-xs text-mint font-semibold mt-0.5">Founder & Technical Lead</p>
                <p className="text-[11px] text-text-muted mt-0.5 font-mono">Software Developer &amp; Automation Engineer</p>
              </div>
              <div className="pt-2 border-t border-surface-border/60 w-full space-y-2">
                <span className="text-xs text-mint bg-emerald/10 border border-emerald/20 px-2.5 py-1 rounded-full block font-semibold">
                  {lang === "hi" ? "सत्यापित सॉफ्टवेयर इंजीनियर" : "Verified Software Engineer"}
                </span>
                <a
                  href="https://jordan9.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Awanish Kumar's Software Developer & Automation Portfolio"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-card hover:bg-emerald/10 border border-emerald/30 hover:border-emerald text-emerald hover:text-mint text-xs font-semibold transition-all group/btn shadow-sm"
                >
                  <Code2 className="size-3.5 group-hover/btn:scale-110 transition-transform" />
                  <span>{lang === "hi" ? "डेवलपर पोर्टफोलियो" : "Developer Portfolio"}</span>
                  <ExternalLink className="size-3 opacity-70 group-hover/btn:opacity-100" />
                </a>
              </div>
            </div>
          </div>

          {/* Bio & Philosophy */}
          <div className="md:col-span-8 space-y-4">
            <span className="text-xs font-mono uppercase text-emerald font-bold">
              {lang === "hi" ? "संस्थापक एवं डेवलपर का संदेश" : "Founder & Developer Statement"}
            </span>
            <h2 className="text-2xl font-bold text-text-primary">
              {lang === "hi"
                ? "अवनीश कुमार — आपकी हर डिजिटल ज़रूरत में सीधे आपके साथ"
                : "Awanish Kumar — Standing Directly Beside Your Business Growth"}
            </h2>
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
              {lang === "hi"
                ? "जब कोई व्यापारी मुझसे बात करता है, तो उनका सबसे बड़ा डर होता है कि 'कहीं पैसे लेकर काम अधूरा न रह जाए' या 'कोई ऐसी तकनीकी बात न हो जो समझ में न आए'। एक सॉफ्टवेयर डेवलपर और ऑटोमेशन इंजीनियर के रूप में, मैंने Radhey Digital को इसी भरोसे और शुद्ध तकनीकी गुणवत्ता को मजबूत करने के लिए स्थापित किया है। हमारी फीस तय और पारदर्शी है (₹500 से शुरू), काम 24-48 घंटे में होता है, और आप कभी भी मुझसे सीधे फोन, व्हाट्सएप या मेरे डेवलपर पोर्टफोलियो के जरिए जुड़ सकते हैं।"
                : "When local business owners approach digital agencies, their biggest fear is hidden fees, fake promises, and technical confusion. As a Software Developer & Automation Engineer, I founded Radhey Digital to eliminate these barriers through direct engineering, transparent upfront pricing, rapid execution, and real accountability on every project."}
            </p>

            <div className="pt-2 flex flex-wrap gap-3 text-xs font-semibold">
              <a
                href="https://jordan9.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Awanish Kumar's Software Developer & Automation Engineer Portfolio"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-bold transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
              >
                <Code2 className="size-4" />
                <span>{lang === "hi" ? "डेवलपर पोर्टफोलियो देखें ↗" : "Developer Portfolio ↗"}</span>
              </a>
              <a
                href="https://wa.me/919415848436"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp with Founder Awanish Kumar"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-card hover:bg-surface-elevated border border-surface-border hover:border-emerald/40 text-text-primary hover:text-emerald transition-all shadow-md focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none active:scale-95"
              >
                <MessageSquare className="size-4 text-emerald" />
                <span>{lang === "hi" ? "व्हाट्सएप चैट" : "WhatsApp Direct"}</span>
              </a>
              <a
                href="tel:+919415848436"
                aria-label="Call Founder Awanish Kumar at +91 94158 48436"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-elevated border border-surface-border text-text-primary hover:text-emerald hover:border-emerald/40 transition-all focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none active:scale-95"
              >
                <Phone className="size-4 text-emerald" />
                <span>+91 94158 48436</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering & Automation Spotlight */}
      <section className="pb-16 max-w-5xl mx-auto px-4">
        <div className="rounded-3xl bg-gradient-to-r from-surface-card via-surface-elevated to-surface-card border border-emerald/30 p-8 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald/10 blur-[100px] rounded-full pointer-events-none" />
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald/10 border border-emerald/20 text-xs font-semibold text-mint">
                <Code2 className="size-3.5" />
                <span>{lang === "hi" ? "सॉफ्टवेयर एवं ऑटोमेशन इंजीनियरिंग" : "Software & Automation Engineering"}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-text-primary">
                {lang === "hi"
                  ? "अवनीश कुमार — सॉफ्टवेयर डेवलपर एवं ऑटोमेशन इंजीनियर"
                  : "Awanish Kumar — Software Developer & Automation Engineer"}
              </h3>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                {lang === "hi"
                  ? "Next.js, React, TypeScript, पायथन ऑटोमेशन स्क्रिप्ट्स और आधुनिक क्लाउड आर्किटेक्चर में विशेषज्ञता। साधारण वेबसाइटों से आगे बढ़कर, आपके व्यवसाय के लिए कस्टम ऑटोमेशन टूल्स और हाई-स्पीड सिस्टम्स तैयार करने का व्यावहारिक अनुभव।"
                  : "Specializing in high-performance web applications, automated business pipelines, Python automation, and AI integrations. Building scalable, robust digital systems with clean architecture and zero bloat."}
              </p>
            </div>
            <div className="md:col-span-4 flex flex-col items-start md:items-end justify-center">
              <a
                href="https://jordan9.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Explore Awanish Kumar's Software Developer & Automation Engineer Portfolio"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald hover:bg-emerald/90 text-obsidian font-bold text-sm shadow-[0_0_25px_rgba(16,185,129,0.35)] transition-all hover:scale-105 active:scale-95"
              >
                <span>{lang === "hi" ? "लाइव पोर्टफोलियो देखें" : "View Live Portfolio"}</span>
                <ExternalLink className="size-4" />
              </a>
              <a
                href="https://jordan9.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Direct link to jordan9.netlify.app"
                className="text-[11px] text-text-muted hover:text-emerald hover:underline mt-2 font-mono transition-colors inline-flex items-center gap-1"
              >
                <span>jordan9.netlify.app</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-surface/30 border-t border-surface-border">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3">
            <ShieldCheck className="size-6 text-emerald" />
            <h4 className="text-base font-bold text-text-primary">
              {lang === "hi" ? "सच्ची सलाह (No Fake Promises)" : "Zero Misrepresentation"}
            </h4>
            <p className="text-xs text-text-muted leading-relaxed">
              {lang === "hi"
                ? "हम कभी भी झूठी गारंटी या फर्जी रिव्यू का सहारा नहीं लेते। जो गूगल के नियम हैं, वही आपको बताते हैं।"
                : "We never sell fake reviews or promise unattainable guarantees. We build on solid technical ground."}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3">
            <Target className="size-6 text-mint" />
            <h4 className="text-base font-bold text-text-primary">
              {lang === "hi" ? "काम की गति (24-48 Hours)" : "Fast Turnaround"}
            </h4>
            <p className="text-xs text-text-muted leading-relaxed">
              {lang === "hi"
                ? "व्यापारी का समय कीमती है। हमारी तकनीकी टीम 24 से 48 घंटे में प्रोफाइल और लिंक्स तैयार कर देती है।"
                : "Local shop owners cannot wait weeks. We deliver technical setups within 24 to 48 hours."}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3">
            <Heart className="size-6 text-emerald" />
            <h4 className="text-base font-bold text-text-primary">
              {lang === "hi" ? "सहानुभूति व समझदारी" : "Empathetic Support"}
            </h4>
            <p className="text-xs text-text-muted leading-relaxed">
              {lang === "hi"
                ? "हर काम हिंदी और सरल भाषा में समझाया जाता है ताकि आप अपने व्यापार के डिजिटल मालिक खुद बने रहें।"
                : "Every step is explained in clear, approachable language so you maintain full ownership of your assets."}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
