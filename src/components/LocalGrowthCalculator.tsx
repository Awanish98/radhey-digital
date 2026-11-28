"use client";

import React, { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import {
  TrendingUp,
  Phone,
  MapPin,
  MessageSquare,
  Sparkles,
  ArrowRight,
  Stethoscope,
  Store,
  UtensilsCrossed,
  Wrench,
  GraduationCap,
  Building2,
  CheckCircle2,
} from "lucide-react";

interface IndustryData {
  id: string;
  nameHi: string;
  nameEn: string;
  icon: React.ComponentType<{ className?: string }>;
  callMultiplier: number;
  viewMultiplier: number;
  dirMultiplier: number;
  waMultiplier: number;
  exampleHi: string;
  exampleEn: string;
}

const INDUSTRIES: IndustryData[] = [
  {
    id: "clinic",
    nameHi: "क्लीनिक / डॉक्टर",
    nameEn: "Clinic / Doctor",
    icon: Stethoscope,
    callMultiplier: 2.8,
    viewMultiplier: 12.5,
    dirMultiplier: 3.2,
    waMultiplier: 2.1,
    exampleHi: "दंत चिकित्सक, फिजिशियन, पैथोलॉजी लैब",
    exampleEn: "Dentists, Physicians, Diagnostics",
  },
  {
    id: "retail",
    nameHi: "दुकान / रिटेल स्टोर",
    nameEn: "Retail & Shopping",
    icon: Store,
    callMultiplier: 2.4,
    viewMultiplier: 15.0,
    dirMultiplier: 4.5,
    waMultiplier: 2.6,
    exampleHi: "कपड़ा, इलेक्ट्रॉनिक्स, मिठाई, हार्डवेयर",
    exampleEn: "Garments, Sweets, Hardware, Electronics",
  },
  {
    id: "food",
    nameHi: "रेस्टोरेंट / कैफ़े / होटल",
    nameEn: "Restaurant & Cafe",
    icon: UtensilsCrossed,
    callMultiplier: 3.1,
    viewMultiplier: 18.0,
    dirMultiplier: 5.2,
    waMultiplier: 3.0,
    exampleHi: "फैमिली रेस्टोरेंट, बेकरी, मिष्ठान्न भंडार",
    exampleEn: "Family Dining, Bakeries, Fast Food",
  },
  {
    id: "service",
    nameHi: "सर्विस / गैराज / सलून",
    nameEn: "Services & Salon",
    icon: Wrench,
    callMultiplier: 2.6,
    viewMultiplier: 11.0,
    dirMultiplier: 3.0,
    waMultiplier: 2.4,
    exampleHi: "कार वर्कशॉप, ब्यूटी सलून, एसी रिपेयर",
    exampleEn: "Car Care, Salons, AC Repair Services",
  },
  {
    id: "education",
    nameHi: "कोचिंग / स्कूल / संस्थान",
    nameEn: "Coaching & Education",
    icon: GraduationCap,
    callMultiplier: 2.5,
    viewMultiplier: 13.0,
    dirMultiplier: 2.8,
    waMultiplier: 3.4,
    exampleHi: "प्रतियोगी परीक्षा कोचिंग, स्कूल, कंप्यूटर सेंटर",
    exampleEn: "Exam Prep, Schools, Computer Institutes",
  },
  {
    id: "business",
    nameHi: "थोक व्यापारी / रियल एस्टेट",
    nameEn: "Wholesale & Business",
    icon: Building2,
    callMultiplier: 2.3,
    viewMultiplier: 9.5,
    dirMultiplier: 2.2,
    waMultiplier: 2.8,
    exampleHi: "होलसेल ट्रेडर्स, प्रॉपर्टी डीलर्स, कंसल्टेंट्स",
    exampleEn: "Wholesalers, Property Dealers, Consultants",
  },
];

export function LocalGrowthCalculator() {
  const { lang } = useLanguage();
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryData>(INDUSTRIES[0]);
  const [currentCalls, setCurrentCalls] = useState<number>(20);

  const estimatedNewCalls = Math.round(currentCalls * selectedIndustry.callMultiplier);
  const estimatedViews = Math.round(currentCalls * selectedIndustry.viewMultiplier * 10);
  const estimatedDirections = Math.round(currentCalls * selectedIndustry.dirMultiplier * 2);
  const estimatedWaLeads = Math.round(currentCalls * selectedIndustry.waMultiplier);

  const industryName = lang === "hi" ? selectedIndustry.nameHi : selectedIndustry.nameEn;

  const handleClaim = () => {
    const text =
      lang === "hi"
        ? `नमस्ते अवनीश जी, मैंने राधे डिजिटल पर '${industryName}' के लिए ग्रोथ कैलकुलेटर देखा। मेरी वर्तमान कॉल्स लगभग ${currentCalls}/माह हैं और मैं इसे ${estimatedNewCalls}+ कॉल्स तक बढ़ाना चाहता हूँ। कृपया मुझे विस्तृत योजना बताएं।`
        : `Hello Awanish ji, I used your Growth Calculator for '${industryName}'. Currently I get around ${currentCalls} inquiries/mo and want to scale to ${estimatedNewCalls}+ customer calls. Please share the growth roadmap.`;
    const url = `https://wa.me/919415848436?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="growth-calculator" className="py-20 md:py-28 bg-surface/50 border-t border-surface-border relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-emerald/30 bg-emerald/10 text-xs font-semibold text-mint">
            <Sparkles className="size-3.5 text-mint" />
            <span>{lang === "hi" ? "इंटरैक्टिव ग्रोथ कैलकुलेटर" : "Interactive Growth Calculator"}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight">
            {lang === "hi" ? (
              <>
                जानिए आपका बिज़नेस Google Maps से{" "}
                <span className="bg-gradient-to-r from-emerald via-mint to-emerald bg-clip-text text-transparent">
                  कितने नए ग्राहक
                </span>{" "}
                पा सकता है
              </>
            ) : (
              <>
                Estimate Your Business Growth From{" "}
                <span className="bg-gradient-to-r from-emerald via-mint to-emerald bg-clip-text text-transparent">
                  Google Maps & WhatsApp
                </span>
              </>
            )}
          </h2>

          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {lang === "hi"
              ? "अपनी व्यापार श्रेणी चुनें और देखें कि सही Google Maps रैंकिंग, सटीक GPS पिन और WhatsApp ऑटोमेशन से आपके पास कितनी अधिक ग्राहक कॉल्स आ सकती हैं।"
              : "Select your industry and current monthly inquiries to simulate your verified Google Maps traffic and direct inbound calls."}
          </p>
        </div>

        {/* Main Calculator Card */}
        <div className="mt-14 max-w-5xl mx-auto rounded-3xl border border-surface-highlight bg-surface-card/95 backdrop-blur-2xl p-6 sm:p-10 shadow-2xl space-y-8">
          {/* Step 1: Industry Selector Grid */}
          <div className="space-y-3">
            <label className="text-xs sm:text-sm font-bold text-text-primary flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="size-5 rounded-full bg-emerald text-obsidian text-[11px] font-black flex items-center justify-center">
                  1
                </span>
                <span>{lang === "hi" ? "अपनी व्यापार श्रेणी चुनें:" : "Choose Your Business Category:"}</span>
              </span>
              <span className="text-xs text-mint font-semibold hidden sm:inline">
                {lang === "hi" ? selectedIndustry.exampleHi : selectedIndustry.exampleEn}
              </span>
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {INDUSTRIES.map((ind) => {
                const Icon = ind.icon;
                const isSelected = selectedIndustry.id === ind.id;
                return (
                  <button
                    key={ind.id}
                    onClick={() => setSelectedIndustry(ind)}
                    className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between gap-2.5 active:scale-95 ${
                      isSelected
                        ? "bg-emerald/15 border-emerald text-text-primary shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                        : "bg-surface-elevated/80 border-surface-border text-text-muted hover:border-surface-highlight hover:text-text-primary"
                    }`}
                  >
                    <div
                      className={`size-8 rounded-xl flex items-center justify-center ${
                        isSelected ? "bg-emerald text-obsidian" : "bg-surface-card text-emerald"
                      }`}
                    >
                      <Icon className="size-4" />
                    </div>
                    <span className="text-xs font-bold leading-tight line-clamp-2">
                      {lang === "hi" ? ind.nameHi : ind.nameEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Slider for current inquiries */}
          <div className="p-5 sm:p-6 rounded-2xl bg-surface-elevated/80 border border-surface-border space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label htmlFor="calls-slider" className="text-xs sm:text-sm font-bold text-text-primary flex items-center gap-2">
                <span className="size-5 rounded-full bg-emerald text-obsidian text-[11px] font-black flex items-center justify-center">
                  2
                </span>
                <span>
                  {lang === "hi"
                    ? "वर्तमान में प्रति माह Google से कितनी कॉल्स / ग्राहक आते हैं?"
                    : "Current monthly customer calls / inquiries from Google:"}
                </span>
              </label>
              <div className="flex items-center gap-2">
                <span className="px-3.5 py-1 rounded-xl bg-emerald text-obsidian font-black text-sm sm:text-base font-mono shadow">
                  {currentCalls} {lang === "hi" ? "कॉल्स / माह" : "Calls / mo"}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <input
                id="calls-slider"
                type="range"
                min="5"
                max="150"
                step="5"
                value={currentCalls}
                onChange={(e) => setCurrentCalls(Number(e.target.value))}
                className="w-full h-2.5 bg-surface-card rounded-lg appearance-none cursor-pointer accent-emerald"
              />
              <div className="flex justify-between text-[11px] text-text-dim font-mono">
                <span>5 {lang === "hi" ? "न्यूनतम" : "Min"}</span>
                <span>50 {lang === "hi" ? "मध्यम" : "Avg"}</span>
                <span>100+ {lang === "hi" ? "व्यस्त" : "High"}</span>
                <span>150 {lang === "hi" ? "अधिकतम" : "Max"}</span>
              </div>

              {/* Quick preset chips for rapid 1-tap calculation on touch screens */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[11px] text-text-muted font-medium">
                  {lang === "hi" ? "त्वरित चयन:" : "Quick Select:"}
                </span>
                {[10, 25, 50, 75, 100, 150].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setCurrentCalls(preset)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all active:scale-95 ${
                      currentCalls === preset
                        ? "bg-emerald text-obsidian shadow-sm"
                        : "bg-surface-card border border-surface-border text-text-muted hover:border-emerald/40 hover:text-text-primary"
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Step 3: Projected Results Display Cards */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-bold text-text-primary flex items-center gap-2">
                <span className="size-5 rounded-full bg-emerald text-obsidian text-[11px] font-black flex items-center justify-center">
                  3
                </span>
                <span>
                  {lang === "hi"
                    ? `राधे डिजिटल ऑप्टिमाइजेशन के बाद अनुमानित मासिक परिणाम:`
                    : `Estimated Monthly Growth With Radhey Digital:`}
                </span>
              </span>
              <span className="text-[11px] text-emerald font-semibold flex items-center gap-1">
                <CheckCircle2 className="size-3.5" />
                {lang === "hi" ? "स्थानीय डेटा आधारित" : "Data-driven projection"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Metric 1: Inbound Calls */}
              <div className="p-5 rounded-2xl bg-emerald/10 border border-emerald/30 space-y-2 relative overflow-hidden group hover:border-emerald transition-all shadow-inner">
                <div className="flex items-center justify-between text-emerald">
                  <Phone className="size-5" />
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald/20 font-bold">
                    +{Math.round((selectedIndustry.callMultiplier - 1) * 100)}%
                  </span>
                </div>
                <div>
                  <div className="text-3xl font-black text-text-primary font-mono tracking-tight">
                    {estimatedNewCalls}
                    <span className="text-sm font-bold text-emerald ml-1">+</span>
                  </div>
                  <p className="text-xs font-bold text-text-primary mt-1">
                    {lang === "hi" ? "सीधी फोन कॉल्स / माह" : "Direct Phone Calls"}
                  </p>
                  <p className="text-[11px] text-text-muted mt-0.5">
                    {lang === "hi" ? "सीधे इच्छुक ग्राहकों के फोन" : "High-intent buyer calls"}
                  </p>
                </div>
              </div>

              {/* Metric 2: Google Search & Maps Views */}
              <div className="p-5 rounded-2xl bg-surface-elevated border border-surface-border space-y-2 hover:border-surface-highlight transition-all">
                <div className="flex items-center justify-between text-mint">
                  <TrendingUp className="size-5" />
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-mint/15 font-bold">
                    {lang === "hi" ? "सर्च इंप्रेशन" : "Searches"}
                  </span>
                </div>
                <div>
                  <div className="text-3xl font-black text-text-primary font-mono tracking-tight">
                    {estimatedViews.toLocaleString("en-IN")}
                    <span className="text-sm font-bold text-mint ml-1">+</span>
                  </div>
                  <p className="text-xs font-bold text-text-primary mt-1">
                    {lang === "hi" ? "गूगल मैप्स व्यूज" : "Google Maps Views"}
                  </p>
                  <p className="text-[11px] text-text-muted mt-0.5">
                    {lang === "hi" ? "क्षेत्रीय सर्च में दुकान की झलक" : "Targeted local visibility"}
                  </p>
                </div>
              </div>

              {/* Metric 3: Doorstep Directions */}
              <div className="p-5 rounded-2xl bg-surface-elevated border border-surface-border space-y-2 hover:border-surface-highlight transition-all">
                <div className="flex items-center justify-between text-emerald">
                  <MapPin className="size-5" />
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald/15 font-bold">
                    {lang === "hi" ? "सटीक पिन" : "Doorstep GPS"}
                  </span>
                </div>
                <div>
                  <div className="text-3xl font-black text-text-primary font-mono tracking-tight">
                    {estimatedDirections}
                    <span className="text-sm font-bold text-emerald ml-1">+</span>
                  </div>
                  <p className="text-xs font-bold text-text-primary mt-1">
                    {lang === "hi" ? "दुकान का रास्ता अनुरोध" : "Direction Requests"}
                  </p>
                  <p className="text-[11px] text-text-muted mt-0.5">
                    {lang === "hi" ? "काउंटर तक आते ग्राहक" : "Footfall walking customers"}
                  </p>
                </div>
              </div>

              {/* Metric 4: WhatsApp Automation */}
              <div className="p-5 rounded-2xl bg-surface-elevated border border-surface-border space-y-2 hover:border-surface-highlight transition-all">
                <div className="flex items-center justify-between text-mint">
                  <MessageSquare className="size-5" />
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-mint/15 font-bold">
                    24/7 AI Bot
                  </span>
                </div>
                <div>
                  <div className="text-3xl font-black text-text-primary font-mono tracking-tight">
                    {estimatedWaLeads}
                    <span className="text-sm font-bold text-mint ml-1">+</span>
                  </div>
                  <p className="text-xs font-bold text-text-primary mt-1">
                    {lang === "hi" ? "WhatsApp लीड्स कैप्चर" : "WhatsApp Inquiries"}
                  </p>
                  <p className="text-[11px] text-text-muted mt-0.5">
                    {lang === "hi" ? "2 सेकंड में कैटलॉग व रिप्लाई" : "Instant 24/7 lead capture"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Callout */}
          <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald/15 via-surface-elevated to-mint/10 border border-emerald/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-sm sm:text-base font-extrabold text-text-primary">
                {lang === "hi"
                  ? `क्या आप अपने ${industryName} के लिए यह ग्रोथ पाना चाहते हैं?`
                  : `Ready to turn these estimates into real customers for your business?`}
              </h4>
              <p className="text-xs text-text-muted">
                {lang === "hi"
                  ? "फाउंडर अवनीश कुमार से सीधे व्हाट्सएप पर इस प्लान की निशुल्क तकनीकी रूपरेखा प्राप्त करें।"
                  : "Connect with founder Awanish Kumar (+91 94158 48436) for your customized execution roadmap."}
              </p>
            </div>

            <button
              onClick={handleClaim}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-xs sm:text-sm shadow-xl transition-all flex items-center justify-center gap-2 shrink-0 group active:scale-95"
            >
              <MessageSquare className="size-4" />
              <span>{lang === "hi" ? "व्हाट्सएप पर यह रोडमैप पाएं" : "Claim This Growth Plan"}</span>
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <p className="text-[11px] text-text-dim text-center leading-relaxed">
            {lang === "hi"
              ? "नोट: यह अनुमान स्थानीय खोज मांग, प्रतिस्पर्धा और सटीक Google Business Profile अनुकूलन पर आधारित है। राधे डिजिटल 100% प्रामाणिक प्रक्रियाओं का पालन करता है।"
              : "Disclaimer: Projections are realistic estimates based on local vicinity search density and proper Google Business Profile optimization. We adhere 100% to Google policies."}
          </p>
        </div>
      </div>
    </section>
  );
}
