"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, Phone, ArrowUp, Bot, Sparkles, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { RadheyAiModal } from "@/components/RadheyAiHelper";

export function FloatingContact() {
  const { lang } = useLanguage();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [showAiTeaser, setShowAiTeaser] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-hide teaser after 16 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowAiTeaser(false), 16000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenAi = () => {
    setIsAiOpen(true);
    setShowAiTeaser(false);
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

      <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 pb-[env(safe-area-inset-bottom)] z-40 flex flex-col items-end gap-2.5 pointer-events-none">
        {/* Animated Teaser Bubble for AI Assistant (only when closed) */}
        {showAiTeaser && !isAiOpen && (
          <div className="pointer-events-auto max-w-[260px] sm:max-w-[290px] p-3 rounded-2xl bg-surface-elevated/95 border border-emerald/40 text-text-primary text-xs shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-bottom-2 duration-300 relative">
            <button
              onClick={() => setShowAiTeaser(false)}
              className="absolute -top-2 -right-2 size-5 rounded-full bg-surface-card border border-surface-border text-text-muted hover:text-text-primary flex items-center justify-center text-[10px] shadow"
              aria-label="Dismiss Teaser"
            >
              ✕
            </button>
            <div className="flex items-start gap-2.5">
              <div className="size-8 rounded-xl bg-emerald/20 text-emerald flex items-center justify-center shrink-0">
                <Bot className="size-4" />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-text-primary text-[11px] sm:text-xs">
                  {lang === "hi" ? "कोई सवाल? मुझसे पूछें!" : "Have a question? Ask AI!"}
                </p>
                <p className="text-[10px] sm:text-[11px] text-text-muted leading-tight">
                  {lang === "hi"
                    ? "Google Maps, वेबसाइट व ऑटोमेशन पर तुरंत सलाह पाएं।"
                    : "Instant bilingual guidance on Google Maps, websites & growth."}
                </p>
                <button
                  onClick={handleOpenAi}
                  className="text-[10px] font-bold text-emerald hover:underline pt-0.5 inline-flex items-center gap-1"
                >
                  <span>{lang === "hi" ? "राधेश्याम AI खोलें →" : "Open Radhey AI →"}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Floating actions: ONLY show when AI is closed to prevent any overlap with the chat input */}
        {!isAiOpen && (
          <>
            {/* Scroll to Top */}
            {showScrollTop && (
              <button
                onClick={scrollToTop}
                className="pointer-events-auto p-2.5 rounded-full bg-surface-elevated/95 border border-surface-highlight text-text-muted hover:text-emerald shadow-xl transition-all hover:scale-110 active:scale-95 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none backdrop-blur-md"
                aria-label="Scroll to Top"
              >
                <ArrowUp className="size-4" />
              </button>
            )}

            {/* Direct Phone Call Button */}
            <a
              href="tel:+919415848436"
              aria-label="Call Founder Awanish Kumar at +91 94158 48436"
              className="pointer-events-auto flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface-card/95 border border-surface-highlight text-text-primary text-xs font-semibold shadow-xl hover:bg-surface-elevated transition-all hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none backdrop-blur-md hover:border-emerald/40"
              title="Call Founder Awanish Kumar (+91 94158 48436)"
            >
              <Phone className="size-3.5 text-emerald shrink-0" />
              <span className="hidden sm:inline font-mono">+91 94158 48436</span>
            </a>

            {/* Floating WhatsApp Action Pill */}
            <a
              href="https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20to%20grow%20my%20business%20online."
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto group relative flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-surface-card/95 border border-emerald/40 text-text-primary hover:border-emerald hover:text-mint text-xs sm:text-xs font-bold shadow-xl transition-all transform hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none backdrop-blur-md"
              aria-label="Chat on WhatsApp with Founder Awanish Kumar"
            >
              <MessageSquare className="size-3.5 text-emerald shrink-0" />
              <span>{lang === "hi" ? "व्हाट्सएप चैट" : "WhatsApp"}</span>
            </a>
          </>
        )}

        {/* Interactive Radhey AI Sahayak Trigger Button (hidden on mobile when chat is open since chat has its own close button) */}
        <button
          onClick={() => (isAiOpen ? setIsAiOpen(false) : handleOpenAi())}
          aria-label={isAiOpen ? "Close AI Helper" : "Open Radhey AI Helper"}
          className={`pointer-events-auto group relative flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full font-extrabold text-xs sm:text-sm shadow-[0_4px_25px_rgba(16,185,129,0.35)] transition-all transform hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none ${
            isAiOpen
              ? "hidden sm:flex bg-surface-elevated border border-emerald/50 text-emerald"
              : "bg-emerald text-obsidian hover:bg-emerald/90"
          }`}
        >
          <span className="relative flex size-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-obsidian opacity-30" />
            <span className="relative inline-flex rounded-full size-2.5 bg-obsidian" />
          </span>
          <Bot className="size-4 shrink-0 fill-current" />
          <span>
            {isAiOpen
              ? lang === "hi"
                ? "सहायक बंद करें"
                : "Close AI"
              : lang === "hi"
              ? "राधे AI सहायक"
              : "Radhey AI"}
          </span>
          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-obsidian/20 text-obsidian font-mono font-bold">
            24/7
          </span>
        </button>
      </div>

      {/* Render AI Chat Modal */}
      <RadheyAiModal isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
    </>
  );
}
