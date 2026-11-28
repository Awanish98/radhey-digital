"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, Phone, ArrowUp } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export function FloatingContact() {
  const { lang } = useLanguage();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 pb-[env(safe-area-inset-bottom)] z-50 flex flex-col items-end gap-2.5 pointer-events-none">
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
        className="pointer-events-auto group relative flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-xs sm:text-sm shadow-[0_4px_25px_rgba(16,185,129,0.45)] transition-all transform hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
        aria-label="Chat on WhatsApp with Founder Awanish Kumar"
      >
        <span className="relative flex size-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-obsidian opacity-30" />
          <span className="relative inline-flex rounded-full size-2.5 bg-obsidian" />
        </span>
        <MessageSquare className="size-4 fill-current shrink-0" />
        <span>{lang === "hi" ? "व्हाट्सएप चैट" : "WhatsApp Chat"}</span>
      </a>
    </div>
  );
}
