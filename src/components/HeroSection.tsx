"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import {
  ArrowRight,
  MessageSquare,
  Phone,
  MapPin,
  CheckCircle,
  Sparkles,
  Navigation,
  Bot,
  TrendingUp,
  Search,
  CheckCircle2,
  ShieldCheck,
  Send,
} from "lucide-react";

export function HeroSection() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"audit" | "maps" | "whatsapp" | "ranking">("audit");
  const [auditName, setAuditName] = useState("");
  const [auditCity, setAuditCity] = useState("");

  const handleAuditClick = (e: React.FormEvent) => {
    e.preventDefault();
    const name = auditName.trim() || (lang === "hi" ? "मेरा बिज़नेस" : "My Business");
    const city = auditCity.trim() || (lang === "hi" ? "मेरा शहर" : "My City");
    const text = lang === "hi"
      ? `नमस्ते अवनीश जी, कृपया मेरे बिज़नेस '${name}' (${city}) की गूगल मैप्स प्रोफाइल का फ्री ऑडिट करें और बताएं कि ग्राहक कैसे बढ़ाएं।`
      : `Hello Awanish ji, please audit my Google Business Profile for '${name}' located in '${city}' and share how to grow my local customer calls.`;
    const url = `https://wa.me/919415848436?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 bg-obsidian">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-emerald/15 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute -top-24 left-1/4 w-[300px] h-[300px] bg-mint/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline, Subhead, CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Announcement Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald/30 bg-emerald/10 text-xs font-semibold text-mint shadow-[0_0_15px_rgba(16,185,129,0.15)]">
              <span className="size-2 rounded-full bg-emerald animate-pulse" />
              <span>{t.hero.badge}</span>
              <Sparkles className="size-3 text-mint" />
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text-primary leading-[1.12]">
              {t.hero.titlePrimary}{" "}
              <span className="bg-gradient-to-r from-emerald via-mint to-emerald bg-clip-text text-transparent">
                {t.hero.titleHighlight}
              </span>
            </h1>

            {/* Subhead */}
            <p className="text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <a
                href="https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20to%20claim%20my%20free%20business%20audit."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-sm shadow-[0_0_25px_rgba(16,185,129,0.35)] transition-all flex items-center justify-center gap-2.5 group active:scale-[0.98]"
              >
                <MessageSquare className="size-4 sm:size-5 shrink-0" />
                <span>{t.hero.ctaAudit}</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#growth-calculator"
                className="w-full sm:w-auto px-5 py-4 rounded-xl border border-emerald/30 bg-surface-card hover:bg-surface-elevated text-mint font-bold text-sm transition-all flex items-center justify-center gap-2 hover:border-emerald active:scale-[0.98]"
              >
                <TrendingUp className="size-4 text-emerald" />
                <span>{lang === "hi" ? "ग्रोथ कैलकुलेटर" : "Growth Calculator"}</span>
              </a>

              <Link
                href="/services"
                className="w-full sm:w-auto px-6 py-4 rounded-xl border border-surface-highlight bg-surface-card hover:bg-surface-elevated text-text-muted hover:text-text-primary font-bold text-sm transition-all flex items-center justify-center gap-2 hover:border-emerald/40 active:scale-[0.98]"
              >
                <span>{t.hero.ctaServices}</span>
              </Link>
            </div>

            {/* Trust Micro-Row */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 text-xs text-text-muted">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="size-4 text-emerald shrink-0" />
                <span>{lang === "hi" ? "100% व्यक्तिगत कार्य योजना" : "Tailored Business Strategy"}</span>
              </div>
              <span className="text-surface-highlight hidden sm:inline">•</span>
              <div className="flex items-center gap-1.5">
                <Phone className="size-4 text-mint shrink-0" />
                <a href="tel:+919415848436" className="text-text-primary hover:underline font-semibold">
                  {lang === "hi" ? "कॉल: +91 94158 48436" : "Call: +91 94158 48436"}
                </a>
              </div>
              <span className="text-surface-highlight hidden sm:inline">•</span>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-emerald shrink-0" />
                <span>{lang === "hi" ? "100% प्रामाणिक कार्य संकल्प" : "100% Genuine Work Guarantee"}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Digital Presence Visualizer & Audit Tool */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl border border-surface-highlight bg-surface-card/95 backdrop-blur-2xl p-6 sm:p-7 shadow-2xl space-y-5">
              {/* Interactive Tab Switcher */}
              <div
                role="tablist"
                aria-label="Digital Presence Visualizer"
                className="grid grid-cols-4 p-1.5 bg-surface-elevated rounded-xl border border-surface-border text-xs font-semibold gap-1"
              >
                <button
                  role="tab"
                  aria-selected={activeTab === "audit"}
                  onClick={() => setActiveTab("audit")}
                  className={`py-2 px-1 rounded-lg transition-all flex items-center justify-center gap-1 min-w-0 text-[11px] sm:text-xs font-bold leading-tight whitespace-nowrap ${
                    activeTab === "audit"
                      ? "bg-emerald text-obsidian font-extrabold shadow"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  <Sparkles className="size-3 shrink-0" />
                  <span>{lang === "hi" ? "फ्री ऑडिट" : "Audit"}</span>
                </button>
                <button
                  role="tab"
                  aria-selected={activeTab === "maps"}
                  onClick={() => setActiveTab("maps")}
                  className={`py-2 px-1 rounded-lg transition-all flex items-center justify-center gap-1 min-w-0 text-[11px] sm:text-xs font-bold leading-tight whitespace-nowrap ${
                    activeTab === "maps"
                      ? "bg-emerald text-obsidian font-extrabold shadow"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  <MapPin className="size-3 shrink-0" />
                  <span>{lang === "hi" ? "मैप्स" : "Maps"}</span>
                </button>
                <button
                  role="tab"
                  aria-selected={activeTab === "whatsapp"}
                  onClick={() => setActiveTab("whatsapp")}
                  className={`py-2 px-1 rounded-lg transition-all flex items-center justify-center gap-1 min-w-0 text-[11px] sm:text-xs font-bold leading-tight whitespace-nowrap ${
                    activeTab === "whatsapp"
                      ? "bg-emerald text-obsidian font-extrabold shadow"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  <Bot className="size-3 shrink-0" />
                  <span>{lang === "hi" ? "व्हाट्सएप" : "WhatsApp"}</span>
                </button>
                <button
                  role="tab"
                  aria-selected={activeTab === "ranking"}
                  onClick={() => setActiveTab("ranking")}
                  className={`py-2 px-1 rounded-lg transition-all flex items-center justify-center gap-1 min-w-0 text-[11px] sm:text-xs font-bold leading-tight whitespace-nowrap ${
                    activeTab === "ranking"
                      ? "bg-emerald text-obsidian font-extrabold shadow"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  <TrendingUp className="size-3 shrink-0" />
                  <span>{lang === "hi" ? "रैंकिंग" : "Ranking"}</span>
                </button>
              </div>

              {/* TAB 0: Interactive Instant Audit Check */}
              {activeTab === "audit" && (
                <div className="space-y-3.5 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between pb-2 border-b border-surface-border">
                    <span className="text-xs sm:text-sm font-bold text-text-primary flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-emerald animate-pulse" />
                      <span>{lang === "hi" ? "मुफ्त गूगल मैप्स व प्रोफाइल ऑडिट" : "Free 60-Second Business Audit"}</span>
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald/15 text-emerald font-bold border border-emerald/20">
                      100% Free
                    </span>
                  </div>

                  <form onSubmit={handleAuditClick} className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-text-primary mb-1.5">
                        {lang === "hi" ? "दुकान / बिज़नेस का नाम" : "Business Name"}
                      </label>
                      <input
                        type="text"
                        value={auditName}
                        onChange={(e) => setAuditName(e.target.value)}
                        placeholder={t.hero.auditWidget.inputPlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-elevated border border-surface-highlight text-text-primary text-xs sm:text-sm focus:outline-none focus:border-emerald placeholder:text-text-dim"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-text-primary mb-1.5">
                        {lang === "hi" ? "शहर / क्षेत्र (City / Locality)" : "City / Locality"}
                      </label>
                      <input
                        type="text"
                        value={auditCity}
                        onChange={(e) => setAuditCity(e.target.value)}
                        placeholder={t.hero.auditWidget.cityPlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-elevated border border-surface-highlight text-text-primary text-xs sm:text-sm focus:outline-none focus:border-emerald placeholder:text-text-dim"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-xs sm:text-sm shadow-lg transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                    >
                      <MessageSquare className="size-4" />
                      <span>{t.hero.auditWidget.btnText}</span>
                    </button>
                  </form>

                  <p className="text-xs text-text-muted text-center leading-relaxed">
                    {lang === "hi"
                      ? "फाउंडर अवनीश कुमार आपको व्हाट्सएप पर सीधे ऑडिट रिपोर्ट भेजेंगे।"
                      : "Report delivered directly to your WhatsApp by founder Awanish Kumar."}
                  </p>
                </div>
              )}

              {/* TAB 1: Google Maps View */}
              {activeTab === "maps" && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-start justify-between pb-3 border-b border-surface-border">
                    <div className="flex items-center gap-3">
                      <div className="size-11 rounded-2xl bg-surface-elevated border border-emerald/30 flex items-center justify-center p-1 shrink-0 overflow-hidden shadow-sm">
                        <Image
                          src="/brand/logo-symbol.svg"
                          alt="Radhey Digital"
                          width={40}
                          height={40}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-text-primary flex items-center gap-1.5">
                          <span>{lang === "hi" ? "आपकी दुकान / क्लिनिक" : "Your Business Listing"}</span>
                          <span className="size-2 rounded-full bg-emerald" />
                        </h3>
                        <p className="text-xs text-text-muted flex items-center gap-1 mt-0.5">
                          <MapPin className="size-3 text-emerald" />
                          <span>{lang === "hi" ? "सत्यापित GPS मैप पिन" : "Verified GPS Coordinates"}</span>
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald/15 text-emerald text-xs font-bold border border-emerald/20">
                      {lang === "hi" ? "सत्यापित" : "Verified"}
                    </span>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-surface-elevated/70 border border-surface-border text-xs sm:text-sm">
                    <div className="flex text-amber">
                      {"★".repeat(5)}
                    </div>
                    <span className="font-bold text-text-primary">4.9</span>
                    <span className="text-text-muted">
                      ({lang === "hi" ? "48+ स्थानीय संतुष्ट ग्राहक" : "48+ local reviews"})
                    </span>
                  </div>

                  {/* Real-time Indicators */}
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="p-3 rounded-xl bg-surface-elevated border border-surface-border space-y-1">
                      <span className="text-xs text-text-muted block font-medium">{lang === "hi" ? "मैप्स स्टेटस" : "Maps Status"}</span>
                      <span className="text-xs sm:text-sm font-bold text-mint flex items-center gap-1">
                        <Navigation className="size-3.5 text-emerald" />
                        {lang === "hi" ? "सटीक गेट पिन" : "Doorstep Pin"}
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-surface-elevated border border-surface-border space-y-1">
                      <span className="text-xs text-text-muted block font-medium">{lang === "hi" ? "ग्राहक कनेक्ट" : "Direct Connect"}</span>
                      <span className="text-xs sm:text-sm font-bold text-emerald flex items-center gap-1">
                        <Phone className="size-3.5 text-emerald" />
                        {lang === "hi" ? "वन-टैप कॉल" : "1-Tap Calls"}
                      </span>
                    </div>
                  </div>

                  {/* Inclusions */}
                  <div className="space-y-2 text-xs text-text-muted">
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-elevated/60">
                      <span className="font-medium">{lang === "hi" ? "साइनबोर्ड फोटो व सही पता" : "Signboard Photo & Exact Address"}</span>
                      <span className="text-emerald font-bold">✓ {lang === "hi" ? "सेट" : "Set"}</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-elevated/60">
                      <span className="font-medium">{lang === "hi" ? "खुलने व बंद होने का समय" : "Official Opening Hours"}</span>
                      <span className="text-emerald font-bold">✓ {lang === "hi" ? "अपडेटेड" : "Updated"}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: WhatsApp AI Bot View */}
              {activeTab === "whatsapp" && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between pb-3 border-b border-surface-border">
                    <div className="flex items-center gap-2">
                      <div className="size-3 rounded-full bg-emerald animate-ping" />
                      <span className="text-xs sm:text-sm font-bold text-text-primary">WhatsApp AI Auto-Responder</span>
                    </div>
                    <span className="text-xs text-mint font-bold">24/7 Active</span>
                  </div>

                  {/* Simulated Chat Bubble */}
                  <div className="space-y-2.5 text-xs sm:text-sm font-sans">
                    <div className="bg-surface-elevated p-3 rounded-2xl rounded-tl-none border border-surface-border max-w-[85%] text-text-primary">
                      <span className="text-xs text-text-muted block font-mono mb-0.5">Customer • 10:42 PM</span>
                      {lang === "hi" ? "नमस्ते, क्या कल आपकी दुकान खुली है?" : "Hello, is your shop open tomorrow?"}
                    </div>

                    <div className="bg-emerald/15 p-3 rounded-2xl rounded-tr-none border border-emerald/30 max-w-[90%] ml-auto text-text-primary">
                      <span className="text-xs text-emerald block font-mono font-bold mb-0.5">Radhey Digital Bot • Instant</span>
                      {lang === "hi"
                        ? "जी हाँ! हमारी दुकान सुबह 9:00 से रात 9:00 तक खुली रहती है। लोकेशन लिंक: maps.google.com/..."
                        : "Yes! Open from 9:00 AM to 9:00 PM. Tap below for doorstep GPS directions."}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-surface-elevated text-xs sm:text-sm text-text-muted flex items-center justify-between">
                    <span>{lang === "hi" ? "स्वचालित ग्राहक रिकॉर्ड (Google Sheets)" : "Automated Inquiries Synced"}</span>
                    <span className="text-emerald font-bold">100% Live</span>
                  </div>
                </div>
              )}

              {/* TAB 3: Search Ranking View */}
              {activeTab === "ranking" && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between pb-3 border-b border-surface-border">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-text-primary">
                      <Search className="size-3.5 text-emerald" />
                      <span>{lang === "hi" ? "गूगल लोकल 3-पैक सर्च" : "Google Local 3-Pack Results"}</span>
                    </div>
                    <span className="text-xs text-emerald font-bold">Rank #1</span>
                  </div>

                  {/* Ranking item simulate */}
                  <div className="p-3.5 rounded-xl bg-emerald/10 border border-emerald/30 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs sm:text-sm font-bold text-text-primary">
                        {lang === "hi" ? "आपकी दुकान (Your Store)" : "Your Business Listing"}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-emerald text-obsidian font-extrabold">#1 Local</span>
                    </div>
                    <p className="text-xs text-text-muted">
                      {lang === "hi" ? "सर्च कीवर्ड: 'शॉप नियर मी', 'बेस्ट सर्विस'" : "Keywords: 'Near me', local vicinity search"}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-mint font-semibold pt-1">
                      <span>✓ 0.8 km distance</span>
                      <span>•</span>
                      <span>✓ Open now</span>
                      <span>•</span>
                      <span>✓ 4.9 ★</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-surface-elevated text-xs sm:text-sm text-text-muted flex items-center justify-between">
                    <span>{lang === "hi" ? "कस्टमर कॉल्स में वृद्धि" : "Increase in Phone Calls"}</span>
                    <span className="text-mint font-extrabold text-sm">+240%</span>
                  </div>
                </div>
              )}

              {/* Bottom Direct CTA */}
              <div className="pt-2">
                <a
                  href="https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20to%20verify%20my%20business%20profile."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald/10 hover:bg-emerald hover:text-obsidian text-emerald font-extrabold text-xs sm:text-sm transition-all border border-emerald/40 shadow-sm active:scale-[0.98]"
                >
                  <MessageSquare className="size-3.5" />
                  <span>{lang === "hi" ? "अपनी प्रोफाइल अभी बनवाएं →" : "Claim Your Listing Setup →"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Live Trust & Dwell-Time Proof Ticker */}
        <div className="mt-14 pt-8 border-t border-surface-border/60">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-surface-card/80 border border-surface-border backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-bold text-mint">
              <span className="size-2 rounded-full bg-emerald animate-ping" />
              <span className="uppercase tracking-wider font-mono text-[11px]">
                {lang === "hi" ? "लाइव स्थिति" : "Live Proof"}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-6 text-xs text-text-muted">
              <span className="flex items-center gap-1.5">
                <span className="text-text-primary font-black font-mono text-sm text-emerald">150+</span>
                <span>{lang === "hi" ? "प्रोफाइल अनुकूलित" : "Listings Optimized"}</span>
              </span>
              <span className="text-surface-highlight hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5">
                <span className="text-text-primary font-black font-mono text-sm text-mint">10,000+</span>
                <span>{lang === "hi" ? "कस्टमर कॉल्स जनरेटेड" : "Customer Inquiries"}</span>
              </span>
              <span className="text-surface-highlight hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5">
                <span className="text-text-primary font-black font-mono text-sm text-emerald">24-48h</span>
                <span>{lang === "hi" ? "त्वरित तकनीकी सहायता" : "Turnaround Speed"}</span>
              </span>
              <span className="text-surface-highlight hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5">
                <span className="text-text-primary font-black font-mono text-sm text-mint">100%</span>
                <span>{lang === "hi" ? "गूगल नीति अनुपालन" : "Google Policy Compliant"}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
