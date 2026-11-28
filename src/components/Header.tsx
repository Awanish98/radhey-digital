"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";
import { useTheme } from "@/components/ThemeProvider";
import { MessageSquare, Phone, Menu, X, ChevronDown, Globe, Sparkles, MapPin, Zap, Code2, ArrowUpRight, Sun, Moon } from "lucide-react";

export function Header() {
  const { lang, toggleLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside or escape
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isServicesActive = pathname.startsWith("/services");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-surface-border bg-obsidian/90 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group focus-visible:ring-2 focus-visible:ring-emerald rounded-xl">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-surface-card border border-emerald/40 flex items-center justify-center p-1.5 shadow-[0_0_15px_rgba(16,185,129,0.25)] group-hover:border-emerald transition-all group-hover:scale-105">
            <Image
              src="/brand/logo-symbol.svg"
              alt="Radhey Digital Emblem"
              width={40}
              height={40}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-text-primary leading-tight flex items-center gap-1.5">
              RADHEY <span className="text-emerald">DIGITAL</span>
            </span>
            <span className="text-[10px] font-semibold text-text-muted tracking-wider uppercase">
              {lang === "hi" ? "लोकल बिज़नेस ग्रोथ" : "Local Business Tech"}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-text-muted">
          <Link
            href="/"
            className={`transition-colors relative py-1 ${
              pathname === "/" ? "text-emerald font-semibold" : "hover:text-emerald"
            }`}
          >
            {t.nav.home}
            {pathname === "/" && (
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-emerald rounded-full" />
            )}
          </Link>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setServicesOpen(!servicesOpen);
                }
              }}
              className={`flex items-center gap-1.5 transition-colors py-2 focus-visible:ring-2 focus-visible:ring-emerald rounded-lg px-1.5 ${
                isServicesActive ? "text-emerald font-semibold" : "hover:text-emerald"
              }`}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              aria-controls="services-dropdown-menu"
            >
              <span>{t.nav.services}</span>
              <ChevronDown className={`size-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180 text-emerald" : ""}`} />
            </button>

            {servicesOpen && (
              <div
                id="services-dropdown-menu"
                role="menu"
                aria-orientation="vertical"
                className="absolute top-full left-0 w-80 rounded-2xl bg-surface-elevated/95 backdrop-blur-2xl border border-surface-highlight p-3 shadow-2xl space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-150 z-50"
              >
                <Link
                  href="/services/google-business-profile"
                  role="menuitem"
                  onClick={() => setServicesOpen(false)}
                  className={`flex items-start gap-3 p-2.5 rounded-xl transition-all group ${
                    pathname === "/services/google-business-profile"
                      ? "bg-emerald/10 border border-emerald/30"
                      : "hover:bg-surface-card border border-transparent"
                  }`}
                >
                  <div className="size-9 rounded-lg bg-emerald/15 border border-emerald/25 text-emerald flex items-center justify-center shrink-0">
                    <MapPin className="size-4 text-emerald" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary group-hover:text-emerald transition-colors">
                      {lang === "hi" ? "गूगल मैप्स / GBP" : "Google Business Profile"}
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">
                      {lang === "hi" ? "सटीक पिन, वेरिफिकेशन व लोकल सर्च" : "Accurate map pin & search rank"}
                    </p>
                  </div>
                </Link>

                <Link
                  href="/services/website-development"
                  role="menuitem"
                  onClick={() => setServicesOpen(false)}
                  className={`flex items-start gap-3 p-2.5 rounded-xl transition-all group ${
                    pathname === "/services/website-development"
                      ? "bg-emerald/10 border border-emerald/30"
                      : "hover:bg-surface-card border border-transparent"
                  }`}
                >
                  <div className="size-9 rounded-lg bg-emerald/15 border border-emerald/25 text-emerald flex items-center justify-center shrink-0">
                    <Globe className="size-4 text-emerald" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary group-hover:text-emerald transition-colors">
                      {lang === "hi" ? "वेबसाइट्स एवं ऐप्स" : "Websites & Landing Pages"}
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">
                      {lang === "hi" ? "मोबाइल फ्रेंडली व सुपरफास्ट" : "Next.js & WhatsApp connected"}
                    </p>
                  </div>
                </Link>

                <Link
                  href="/services/whatsapp-automation"
                  role="menuitem"
                  onClick={() => setServicesOpen(false)}
                  className={`flex items-start gap-3 p-2.5 rounded-xl transition-all group ${
                    pathname === "/services/whatsapp-automation"
                      ? "bg-emerald/10 border border-emerald/30"
                      : "hover:bg-surface-card border border-transparent"
                  }`}
                >
                  <div className="size-9 rounded-lg bg-emerald/15 border border-emerald/25 text-emerald flex items-center justify-center shrink-0">
                    <Zap className="size-4 text-emerald" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary group-hover:text-emerald transition-colors">
                      {lang === "hi" ? "AI एवं व्हाट्सएप ऑटोमेशन" : "WhatsApp AI Automation"}
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">
                      {lang === "hi" ? "ऑटो-रिप्लाई व ग्राहक सहायता बॉट्स" : "Instant 24/7 lead responses"}
                    </p>
                  </div>
                </Link>

                <div className="pt-2 border-t border-surface-border/60 space-y-1">
                  <Link
                    href="/#growth-calculator"
                    role="menuitem"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-text-primary hover:bg-emerald/10 hover:text-emerald transition-colors"
                  >
                    <Sparkles className="size-3.5 text-mint shrink-0" />
                    <span>{lang === "hi" ? "ग्रोथ कैलकुलेटर (फ्री टूल)" : "Growth Calculator (Free Tool)"}</span>
                  </Link>

                  <Link
                    href="/#audit-quiz"
                    role="menuitem"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-text-primary hover:bg-emerald/10 hover:text-emerald transition-colors"
                  >
                    <MapPin className="size-3.5 text-emerald shrink-0" />
                    <span>{lang === "hi" ? "60-सेकंड बिज़नेस टेस्ट" : "60-Second Business Diagnostic"}</span>
                  </Link>
                </div>

                <div className="pt-2 border-t border-surface-border/60 flex items-center justify-between px-1">
                  <Link
                    href="/services"
                    role="menuitem"
                    onClick={() => setServicesOpen(false)}
                    className="text-xs font-bold text-emerald hover:text-mint py-1"
                  >
                    {lang === "hi" ? "सभी सेवाएं देखें →" : "View All Services →"}
                  </Link>
                  <a
                    href="https://jordan9.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    aria-label="Awanish Kumar — Software Developer & Automation Engineer Portfolio"
                    onClick={() => setServicesOpen(false)}
                    className="text-[11px] text-text-muted hover:text-emerald inline-flex items-center gap-1 py-1 transition-colors"
                  >
                    <Code2 className="size-3 text-emerald" />
                    <span>{t.nav.developerPortfolio}</span>
                    <ArrowUpRight className="size-2.5 opacity-70" />
                  </a>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/portfolio"
            className={`transition-colors relative py-1 ${
              pathname === "/portfolio" ? "text-emerald font-semibold" : "hover:text-emerald"
            }`}
          >
            {t.nav.portfolio}
            {pathname === "/portfolio" && (
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-emerald rounded-full" />
            )}
          </Link>

          <Link
            href="/pricing"
            className={`transition-colors relative py-1 ${
              pathname === "/pricing" ? "text-emerald font-semibold" : "hover:text-emerald"
            }`}
          >
            {t.nav.pricing}
            {pathname === "/pricing" && (
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-emerald rounded-full" />
            )}
          </Link>

          <Link
            href="/about"
            className={`transition-colors relative py-1 ${
              pathname === "/about" ? "text-emerald font-semibold" : "hover:text-emerald"
            }`}
          >
            {t.nav.about}
            {pathname === "/about" && (
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-emerald rounded-full" />
            )}
          </Link>

          <Link
            href="/blog"
            className={`transition-colors relative py-1 ${
              pathname === "/blog" ? "text-emerald font-semibold" : "hover:text-emerald"
            }`}
          >
            {t.nav.blog}
            {pathname === "/blog" && (
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-emerald rounded-full" />
            )}
          </Link>

          <Link
            href="/contact"
            className={`transition-colors relative py-1 ${
              pathname === "/contact" ? "text-emerald font-semibold" : "hover:text-emerald"
            }`}
          >
            {t.nav.contact}
            {pathname === "/contact" && (
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-emerald rounded-full" />
            )}
          </Link>
        </nav>

        {/* Action Controls & Language Switcher */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Developer Portfolio Link */}
          <a
            href="https://jordan9.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            title="Awanish Kumar — Software Developer & Automation Engineer Portfolio"
            aria-label="Awanish Kumar — Software Developer & Automation Engineer Portfolio"
            className="hidden lg:inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-lg border border-surface-highlight bg-surface-card hover:bg-surface-elevated text-xs font-semibold text-text-primary hover:text-emerald transition-all hover:border-emerald/40 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
          >
            <Code2 className="size-3.5 text-emerald shrink-0" />
            <span className="hidden xl:inline">{t.nav.developer}</span>
            <ArrowUpRight className="hidden xl:inline size-3 opacity-60" />
          </a>

          {/* Bilingual Switch Button */}
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-surface-highlight bg-surface-card hover:bg-surface-elevated text-xs font-semibold text-text-primary transition-all hover:border-emerald/40"
            aria-label="Switch Language"
          >
            <Globe className="size-3.5 text-emerald" />
            <span>{lang === "hi" ? "English" : "हिन्दी"}</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to Dark Obsidian Mode" : "Switch to Daylight Mode"}
            title={theme === "light" ? (lang === "hi" ? "डार्क थीम करें" : "Dark Mode") : (lang === "hi" ? "लाइट थीम करें" : "Light Mode")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-surface-highlight bg-surface-card hover:bg-surface-elevated text-xs font-semibold text-text-primary transition-all hover:border-emerald/40 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
          >
            {theme === "light" ? (
              <>
                <Moon className="size-3.5 text-text-muted" />
                <span className="hidden xl:inline">{lang === "hi" ? "डार्क" : "Dark"}</span>
              </>
            ) : (
              <>
                <Sun className="size-3.5 text-amber" />
                <span className="hidden xl:inline">{lang === "hi" ? "लाइट" : "Light"}</span>
              </>
            )}
          </button>

          {/* WhatsApp Action Button */}
          <a
            href="https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20a%20free%20audit%20for%20my%20business."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <MessageSquare className="size-4" />
            <span>{t.nav.whatsappQuick}</span>
          </a>
        </div>

        {/* Mobile Header Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-surface-border bg-surface-card text-text-primary hover:border-emerald/40 transition-colors"
            aria-label={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
            title={theme === "light" ? "Dark Mode" : "Light Mode"}
          >
            {theme === "light" ? (
              <Moon className="size-4 text-text-muted" />
            ) : (
              <Sun className="size-4 text-amber" />
            )}
          </button>
          <button
            onClick={toggleLang}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-surface-border bg-surface-card text-xs font-bold text-text-primary"
            aria-label="Switch Language"
          >
            <span>{lang === "hi" ? "EN" : "हिन्दी"}</span>
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2.5 rounded-xl bg-surface-card border border-surface-border text-text-primary hover:border-emerald/40 transition-colors"
            aria-label="Toggle Mobile Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-surface-border bg-obsidian/98 backdrop-blur-2xl p-6 space-y-4 animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="flex flex-col space-y-2 text-base font-semibold text-text-primary">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`py-2 px-3 rounded-lg transition-colors flex items-center justify-between ${
                pathname === "/" ? "bg-emerald/10 text-emerald font-bold" : "hover:text-emerald hover:bg-surface-card"
              }`}
            >
              <span>{t.nav.home}</span>
              {pathname === "/" && <span className="size-1.5 rounded-full bg-emerald" />}
            </Link>

            <Link
              href="/services/google-business-profile"
              onClick={() => setMobileOpen(false)}
              className={`py-2 px-3 rounded-lg transition-colors flex items-center justify-between ${
                pathname === "/services/google-business-profile" ? "bg-emerald/10 text-emerald font-bold" : "hover:text-emerald hover:bg-surface-card"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <MapPin className="size-4 text-emerald shrink-0" />
                <span>{t.nav.gbp}</span>
              </span>
              {pathname === "/services/google-business-profile" && <span className="size-1.5 rounded-full bg-emerald" />}
            </Link>

            <Link
              href="/services/website-development"
              onClick={() => setMobileOpen(false)}
              className={`py-2 px-3 rounded-lg transition-colors flex items-center justify-between ${
                pathname === "/services/website-development" ? "bg-emerald/10 text-emerald font-bold" : "hover:text-emerald hover:bg-surface-card"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Globe className="size-4 text-emerald shrink-0" />
                <span>{t.nav.websites}</span>
              </span>
              {pathname === "/services/website-development" && <span className="size-1.5 rounded-full bg-emerald" />}
            </Link>

            <Link
              href="/services/whatsapp-automation"
              onClick={() => setMobileOpen(false)}
              className={`py-2 px-3 rounded-lg transition-colors flex items-center justify-between ${
                pathname === "/services/whatsapp-automation" ? "bg-emerald/10 text-emerald font-bold" : "hover:text-emerald hover:bg-surface-card"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Zap className="size-4 text-emerald shrink-0" />
                <span>{t.nav.automation}</span>
              </span>
              {pathname === "/services/whatsapp-automation" && <span className="size-1.5 rounded-full bg-emerald" />}
            </Link>

            <Link
              href="/portfolio"
              onClick={() => setMobileOpen(false)}
              className={`py-2 px-3 rounded-lg transition-colors flex items-center justify-between ${
                pathname === "/portfolio" ? "bg-emerald/10 text-emerald font-bold" : "hover:text-emerald hover:bg-surface-card"
              }`}
            >
              <span>{t.nav.portfolio}</span>
              {pathname === "/portfolio" && <span className="size-1.5 rounded-full bg-emerald" />}
            </Link>

            <Link
              href="/pricing"
              onClick={() => setMobileOpen(false)}
              className={`py-2 px-3 rounded-lg transition-colors flex items-center justify-between ${
                pathname === "/pricing" ? "bg-emerald/10 text-emerald font-bold" : "hover:text-emerald hover:bg-surface-card"
              }`}
            >
              <span>{t.nav.pricing}</span>
              {pathname === "/pricing" && <span className="size-1.5 rounded-full bg-emerald" />}
            </Link>

            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className={`py-2 px-3 rounded-lg transition-colors flex items-center justify-between ${
                pathname === "/about" ? "bg-emerald/10 text-emerald font-bold" : "hover:text-emerald hover:bg-surface-card"
              }`}
            >
              <span>{t.nav.about}</span>
              {pathname === "/about" && <span className="size-1.5 rounded-full bg-emerald" />}
            </Link>

            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className={`py-2 px-3 rounded-lg transition-colors flex items-center justify-between ${
                pathname === "/blog" ? "bg-emerald/10 text-emerald font-bold" : "hover:text-emerald hover:bg-surface-card"
              }`}
            >
              <span>{t.nav.blog}</span>
              {pathname === "/blog" && <span className="size-1.5 rounded-full bg-emerald" />}
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className={`py-2 px-3 rounded-lg transition-colors flex items-center justify-between ${
                pathname === "/contact" ? "bg-emerald/10 text-emerald font-bold" : "hover:text-emerald hover:bg-surface-card"
              }`}
            >
              <span>{t.nav.contact}</span>
              {pathname === "/contact" && <span className="size-1.5 rounded-full bg-emerald" />}
            </Link>
          </div>

          <div className="pt-4 border-t border-surface-border flex flex-col gap-3">
            {/* Mobile Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="w-full flex items-center justify-between py-2.5 px-3.5 rounded-xl border border-surface-border bg-surface-card text-text-primary font-semibold text-xs hover:border-emerald/40 transition-colors"
            >
              <span className="flex items-center gap-2">
                {theme === "light" ? <Moon className="size-4 text-text-muted" /> : <Sun className="size-4 text-amber" />}
                <span>{theme === "light" ? (lang === "hi" ? "डार्क थीम चालू करें" : "Switch to Dark Mode") : (lang === "hi" ? "डेलाइट थीम चालू करें" : "Switch to Daylight Mode")}</span>
              </span>
              <span className="text-[11px] font-bold text-emerald">
                {theme === "light" ? "Dark" : "Light"}
              </span>
            </button>

            <a
              href="https://jordan9.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              aria-label="Awanish Kumar — Software Developer & Automation Engineer Portfolio"
              className="w-full flex items-center justify-between py-2.5 px-3.5 rounded-xl border border-emerald/30 bg-surface-card text-mint font-semibold text-xs hover:border-emerald transition-colors"
            >
              <span className="flex items-center gap-2">
                <Code2 className="size-4 text-emerald" />
                <span>{lang === "hi" ? "अवनीश कुमार (डेवलपर पोर्टफोलियो)" : "Awanish Kumar (Developer Portfolio)"}</span>
              </span>
              <ArrowUpRight className="size-3.5 text-emerald" />
            </a>
            <a
              href="https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20a%20free%20audit."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald text-obsidian font-bold text-sm shadow-md active:scale-[0.98] transition-transform"
            >
              <MessageSquare className="size-4" />
              <span>{t.nav.whatsappQuick} (+91 94158 48436)</span>
            </a>
            <a
              href="tel:+919415848436"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-surface-border bg-surface-card text-text-primary font-semibold text-sm hover:border-emerald/40 transition-colors"
            >
              <Phone className="size-4 text-emerald" />
              <span>{lang === "hi" ? "सीधा फोन करें (+91 94158 48436)" : "Call Directly (+91 94158 48436)"}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
