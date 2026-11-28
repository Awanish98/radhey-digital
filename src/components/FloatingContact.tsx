"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, Phone, ArrowUp, Bot, Sparkles, X, ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { RadheyAiModal } from "@/components/RadheyAiHelper";

export function FloatingContact() {
  const { lang } = useLanguage();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [showAiGreeting, setShowAiGreeting] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-dismiss greeting bubble after 20 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowAiGreeting(false), 20000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenAi = () => {
    setIsAiOpen(true);
    setShowAiGreeting(false);
  };

  return (
    <>
      {/* Mobile backdrop overlay to tap-to-close AI chat */}
      {isAiOpen && (
        <div
          onClick={() => setIsAiOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 sm:hidden transition-opacity"
          aria-hidden="true"
        />
      )}

      <div className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 pb-[env(safe-area-inset-bottom)] z-40 flex flex-col items-end gap-3 pointer-events-none">
        {/* Proactive Greeting Speech Bubble for AI Assistant */}
        {showAiGreeting && !isAiOpen && (
          <div className="pointer-events-auto max-w-[280px] sm:max-w-[320px] p-3.5 rounded-2xl bg-surface-card/95 border border-emerald/40 text-text-primary text-xs shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-3 duration-300 relative group">
            {/* Dismiss Button */}
            <button
              onClick={() => setShowAiGreeting(false)}
              className="absolute -top-2 -right-2 size-6 rounded-full bg-surface-elevated border border-surface-border text-text-muted hover:text-text-primary flex items-center justify-center text-xs shadow-md transition-transform hover:scale-110 active:scale-95"
              aria-label="Dismiss Greeting"
            >
              ✕
            </button>

            {/* Bubble Header */}
            <div className="flex items-center gap-2 pb-2 border-b border-surface-border/60">
              <div className="relative size-7 rounded-lg bg-emerald/20 text-emerald flex items-center justify-center shrink-0">
                <Bot className="size-4" />
                <span className="absolute -bottom-0.5 -right-0.5 size-2 rounded-full bg-emerald" />
              </div>
              <div className="min-w-0">
                <span className="font-extrabold text-xs text-text-primary block truncate">
                  {lang === "hi" ? "राधेश्याम AI सहायक" : "Radhey AI Assistant"}
                </span>
                <span className="text-[10px] text-emerald font-semibold flex items-center gap-1">
                  <span className="size-1.5 rounded-full bg-emerald animate-pulse" />
                  {lang === "hi" ? "24/7 सक्रिय" : "Online 24/7"}
                </span>
              </div>
            </div>

            {/* Bubble Message */}
            <p className="text-xs text-text-muted leading-relaxed mt-2">
              {lang === "hi"
                ? "नमस्ते! अपनी दुकान या क्लिनिक को Google Maps पर टॉप पर लाना चाहते हैं? मुझसे फ्री सलाह लें।"
                : "Hello! Want to rank your shop or clinic #1 on Google Maps? Get instant free guidance."}
            </p>

            {/* Quick Action Trigger Chips */}
            <div className="mt-2.5 pt-2 border-t border-surface-border/40 flex flex-col gap-1.5">
              <button
                onClick={handleOpenAi}
                className="w-full text-left px-2.5 py-1.5 rounded-lg bg-emerald/10 hover:bg-emerald/20 border border-emerald/25 text-xs font-semibold text-text-primary hover:text-emerald transition-all flex items-center justify-between group/chip"
              >
                <span>{lang === "hi" ? "📍 गूगल मैप्स पर रैंक कैसे करें?" : "📍 How to rank on Google Maps?"}</span>
                <ChevronRight className="size-3 text-emerald group-hover/chip:translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={handleOpenAi}
                className="w-full text-left px-2.5 py-1.5 rounded-lg bg-surface-elevated hover:bg-surface-highlight border border-surface-border text-xs font-semibold text-text-muted hover:text-text-primary transition-all flex items-center justify-between group/chip"
              >
                <span>{lang === "hi" ? "✨ फ्री बिज़नेस ऑडिट कैसे लें?" : "✨ How to claim free audit?"}</span>
                <ChevronRight className="size-3 text-text-dim group-hover/chip:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        )}

        {/* Streamlined Floating Dock Row: Unified Single-Line Control Dock */}
        {!isAiOpen && (
          <div className="pointer-events-auto flex items-center gap-2 p-1.5 rounded-full bg-surface-card/95 border border-surface-highlight shadow-2xl backdrop-blur-xl">
            {/* Scroll to Top Button */}
            {showScrollTop && (
              <button
                onClick={scrollToTop}
                className="size-10 rounded-full bg-surface-elevated hover:bg-surface-highlight border border-surface-border text-text-muted hover:text-emerald flex items-center justify-center transition-all hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
                aria-label="Scroll to top"
                title="Scroll to top"
              >
                <ArrowUp className="size-4" />
              </button>
            )}

            {/* Direct Phone Call Icon */}
            <a
              href="tel:+919415848436"
              className="size-10 rounded-full bg-surface-elevated hover:bg-surface-highlight border border-surface-border text-text-primary hover:text-emerald flex items-center justify-center transition-all hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
              aria-label="Call Founder Awanish Kumar at +91 94158 48436"
              title="Call Founder (+91 94158 48436)"
            >
              <Phone className="size-4 text-emerald" />
            </a>

            {/* WhatsApp Quick Chat Icon */}
            <a
              href="https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20to%20grow%20my%20business%20online."
              target="_blank"
              rel="noopener noreferrer"
              className="size-10 rounded-full bg-surface-elevated hover:bg-surface-highlight border border-emerald/40 text-text-primary hover:text-emerald flex items-center justify-center transition-all hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
              aria-label="Chat on WhatsApp with Founder"
              title="WhatsApp: +91 94158 48436"
            >
              <MessageSquare className="size-4 text-emerald" />
            </a>

            {/* Primary Interactive Radhey AI Sahayak Trigger Button */}
            <button
              onClick={handleOpenAi}
              aria-label="Open Radhey AI Helper"
              className="group relative flex items-center gap-2 px-4 py-2 sm:py-2.5 rounded-full bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-xs sm:text-sm shadow-[0_4px_20px_rgba(16,185,129,0.35)] transition-all transform hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
            >
              <span className="relative flex size-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-obsidian opacity-30" />
                <span className="relative inline-flex rounded-full size-2.5 bg-obsidian" />
              </span>
              <Bot className="size-4 shrink-0 fill-current" />
              <span>{lang === "hi" ? "राधे AI सहायक" : "Radhey AI"}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-obsidian/20 text-obsidian font-mono font-bold">
                24/7
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Render AI Chat Modal */}
      <RadheyAiModal isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
    </>
  );
}
