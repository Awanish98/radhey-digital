"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLanguage } from "@/components/LanguageProvider";
import { contactFormSchema, ContactFormData } from "@/lib/schemas";
import {
  Phone,
  MessageSquare,
  MapPin,
  CheckCircle,
  Loader2,
  Send,
  Code2,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Sparkles,
} from "lucide-react";

export function ContactSection() {
  const { lang, t } = useLanguage();
  const [formMode, setFormMode] = useState<"quick" | "detailed">("quick");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [lastWaUrl, setLastWaUrl] = useState<string>("");

  // Quick Callback Form States
  const [quickName, setQuickName] = useState("");
  const [quickPhone, setQuickPhone] = useState("");
  const [quickError, setQuickError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      businessName: "",
      businessCategory: "Retail / Shop",
      city: "",
      phone: "",
      serviceRequired: "Google Business Profile",
      existingWebsite: "",
      message: "",
      honeypot: "",
    },
  });

  // Handle 10-second Quick Callback
  const handleQuickCallback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName.trim() || quickPhone.trim().length < 10) {
      setQuickError(
        lang === "hi"
          ? "कृपया अपना नाम और कम से कम 10 अंकों का मोबाइल नंबर दें।"
          : "Please enter your name and a valid 10-digit mobile number."
      );
      return;
    }
    setQuickError("");
    setSubmitting(true);

    const waText = lang === "hi"
      ? `*त्वरित कॉल बैक अनुरोध - राधे डिजिटल*\n*नाम:* ${quickName}\n*मोबाइल:* ${quickPhone}\n*अनुरोध:* कृपया मुझे 15 मिनट के भीतर कॉल करें, मुझे अपने बिज़नेस का गूगल सेटअप करवाना है।`
      : `*Quick Callback Request - Radhey Digital*\n*Name:* ${quickName}\n*Phone:* ${quickPhone}\n*Request:* Please call me back within 15 minutes regarding Google Business Profile setup.`;

    const waUrl = `https://wa.me/919415848436?text=${encodeURIComponent(waText)}`;
    setLastWaUrl(waUrl);

    try {
      window.open(waUrl, "_blank");
    } catch {
      // Handled by UI button
    }

    setSubmitted(true);
    setSubmitting(false);
    setQuickName("");
    setQuickPhone("");
  };

  // Handle Detailed Form
  const onSubmit = async (data: ContactFormData) => {
    if (data.honeypot) return;
    setSubmitting(true);
    try {
      const waText = `*New Business Inquiry - Radhey Digital*
*Name:* ${data.fullName}
*Business:* ${data.businessName}
*Category:* ${data.businessCategory}
*City:* ${data.city}
*Phone:* ${data.phone}
*Service:* ${data.serviceRequired}
*Message:* ${data.message}`;

      const waUrl = `https://wa.me/919415848436?text=${encodeURIComponent(waText)}`;
      setLastWaUrl(waUrl);

      try {
        window.open(waUrl, "_blank");
      } catch {
        // Fallback in UI
      }

      setSubmitted(true);
      reset();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-obsidian border-t border-surface-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Founder Contacts & Guarantees */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald/20 bg-emerald/5 text-xs font-semibold text-emerald">
              <Sparkles className="size-3" />
              <span>{t.contact.badge}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
              {t.contact.title}
            </h2>

            <p className="text-sm text-text-muted leading-relaxed">
              {t.contact.subtitle}
            </p>

            {/* Direct Cards */}
            <div className="space-y-4 pt-2">
              <a
                href="https://wa.me/919415848436"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-surface-card border border-surface-border hover:border-emerald/40 transition-all flex items-center gap-4 group shadow-md"
              >
                <div className="size-12 rounded-xl bg-emerald/10 border border-emerald/20 flex items-center justify-center text-emerald group-hover:scale-105 transition-transform shrink-0">
                  <MessageSquare className="size-6" />
                </div>
                <div>
                  <span className="text-xs text-mint font-semibold block">
                    {lang === "hi" ? "सीधा व्हाट्सएप चैट (फाउंडर)" : "WhatsApp Founder Directly"}
                  </span>
                  <span className="text-base font-bold text-text-primary group-hover:text-emerald transition-colors font-mono">
                    +91 94158 48436
                  </span>
                  <span className="text-xs text-text-muted block mt-0.5">
                    {lang === "hi" ? "तुरंत उत्तर • अवनीश कुमार" : "Quick 5-min replies • Awanish Kumar"}
                  </span>
                </div>
              </a>

              <a
                href="tel:+919415848436"
                className="p-5 rounded-2xl bg-surface-card border border-surface-border hover:border-emerald/40 transition-all flex items-center gap-4 group shadow-md"
              >
                <div className="size-12 rounded-xl bg-emerald/10 border border-emerald/20 flex items-center justify-center text-emerald group-hover:scale-105 transition-transform shrink-0">
                  <Phone className="size-6" />
                </div>
                <div>
                  <span className="text-xs text-mint font-semibold block">
                    {lang === "hi" ? "डायरेक्ट फोन कॉल" : "Direct Phone Call"}
                  </span>
                  <span className="text-base font-bold text-text-primary group-hover:text-emerald transition-colors font-mono">
                    +91 94158 48436
                  </span>
                  <span className="text-xs text-text-muted block mt-0.5">
                    {lang === "hi" ? "सुबह 9 बजे से रात 9 बजे तक (IST)" : "9:00 AM - 9:00 PM IST Daily"}
                  </span>
                </div>
              </a>

              {/* Service Territory */}
              <div className="p-5 rounded-2xl bg-surface-card border border-surface-border flex items-center gap-4 shadow-md">
                <div className="size-12 rounded-xl bg-surface-elevated border border-surface-border flex items-center justify-center text-emerald shrink-0">
                  <MapPin className="size-6" />
                </div>
                <div>
                  <span className="text-xs text-mint font-semibold block">
                    {lang === "hi" ? "कार्यक्षेत्र" : "Service Coverage"}
                  </span>
                  <span className="text-xs text-text-muted leading-relaxed block mt-0.5">
                    {t.contact.location}
                  </span>
                </div>
              </div>

              {/* Developer Portfolio */}
              <a
                href="https://jordan9.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Awanish Kumar Portfolio"
                className="p-5 rounded-2xl bg-surface-card border border-surface-border hover:border-emerald/40 transition-all flex items-center gap-4 group shadow-md"
              >
                <div className="size-12 rounded-xl bg-emerald/10 border border-emerald/20 flex items-center justify-center text-emerald group-hover:scale-105 transition-transform shrink-0">
                  <Code2 className="size-6" />
                </div>
                <div>
                  <span className="text-xs text-mint font-semibold flex items-center gap-1">
                    <span>{lang === "hi" ? "डेवलपर पोर्टफोलियो" : "Developer Portfolio"}</span>
                    <ArrowUpRight className="size-3 opacity-70 group-hover:opacity-100" />
                  </span>
                  <span className="text-base font-bold text-text-primary group-hover:text-emerald transition-colors block">
                    Awanish Kumar
                  </span>
                  <span className="text-xs text-text-muted block mt-0.5">
                    Software Developer &amp; Automation Engineer
                  </span>
                </div>
              </a>

              {/* Customer Guarantee Card */}
              <div className="p-5 rounded-2xl bg-emerald/10 border border-emerald/30 space-y-2 shadow-inner">
                <div className="flex items-center gap-2 text-xs font-bold text-mint">
                  <ShieldCheck className="size-4 text-emerald" />
                  <span>{lang === "hi" ? "100% शून्य जोखिम वादा (Zero-Risk Guarantee)" : "Zero-Risk Client Guarantee"}</span>
                </div>
                <p className="text-xs text-text-muted leading-relaxed">
                  {lang === "hi"
                    ? "शुरुआती बिजनेस ऑडिट 100% मुफ्त है। काम शुरू करने से पहले आपको स्पष्ट प्रस्ताव दिया जाता है। कोई अग्रिम धोखाधड़ी नहीं।"
                    : "Initial business audit is 100% free. Clear proposal before any payment. Guaranteed official compliance."}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: 2-Mode Functional Contact / Callback Interface */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-3xl bg-surface-card border border-surface-border shadow-2xl relative space-y-6">
              {/* Tab Selector: Quick Callback vs Detailed Form */}
              <div className="flex items-center p-1 bg-surface-elevated rounded-xl border border-surface-border gap-1">
                <button
                  type="button"
                  onClick={() => setFormMode("quick")}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    formMode === "quick"
                      ? "bg-emerald text-obsidian shadow-md"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  <Zap className="size-3.5" />
                  <span>{t.contact.quickCallTab}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormMode("detailed")}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    formMode === "detailed"
                      ? "bg-emerald text-obsidian shadow-md"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  <Send className="size-3.5" />
                  <span>{t.contact.detailedTab}</span>
                </button>
              </div>

              {submitted ? (
                /* Success State with Fail-Safe WhatsApp Trigger */
                <div className="p-8 rounded-2xl bg-emerald/10 border border-emerald/30 text-center space-y-4 animate-in fade-in">
                  <CheckCircle className="size-12 text-emerald mx-auto" />
                  <h4 className="text-xl font-bold text-text-primary">
                    {lang === "hi" ? "अनुरोध सफलतापूर्वक प्राप्त हुआ!" : "Request Received Successfully!"}
                  </h4>
                  <p className="text-xs sm:text-sm text-text-muted max-w-md mx-auto">
                    {lang === "hi"
                      ? "अवनीश कुमार 15 मिनट से 12 घंटे के भीतर आपसे सीधे संपर्क करेंगे।"
                      : "Awanish Kumar will contact you directly within working hours."}
                  </p>

                  {/* Fallback Direct WhatsApp Button */}
                  {lastWaUrl && (
                    <div className="pt-2">
                      <a
                        href={lastWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-sm shadow-xl active:scale-95 transition-all"
                      >
                        <MessageSquare className="size-4" />
                        <span>{lang === "hi" ? "👉 व्हाट्सएप चैट तुरंत खोलें" : "👉 Open WhatsApp Chat Directly"}</span>
                      </a>
                    </div>
                  )}

                  <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href="tel:+919415848436"
                      className="px-4 py-2 rounded-lg border border-surface-border bg-surface-card hover:bg-surface-elevated text-text-primary text-xs font-bold flex items-center gap-1.5"
                    >
                      <Phone className="size-3.5 text-emerald" />
                      <span>{t.contact.callNowBtn}</span>
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2 rounded-lg bg-surface-highlight hover:bg-surface-elevated text-text-muted hover:text-text-primary text-xs font-semibold"
                    >
                      {lang === "hi" ? "अन्य संदेश भेजें" : "Send Another Inquiry"}
                    </button>
                  </div>
                </div>
              ) : formMode === "quick" ? (
                /* Mode 1: 10-Second Quick Callback */
                <form onSubmit={handleQuickCallback} className="space-y-5 animate-in fade-in">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-text-primary">
                      {t.contact.quickCallTitle}
                    </h3>
                    <p className="text-xs text-text-muted mt-1 leading-relaxed">
                      {t.contact.quickCallSubtitle}
                    </p>
                  </div>

                  {quickError && (
                    <p className="text-rose-400 text-xs font-semibold p-2.5 rounded-lg bg-rose-950/20 border border-rose-500/20">
                      {quickError}
                    </p>
                  )}

                  <div className="space-y-4">
                    <div>
                      <label htmlFor="quickName" className="block text-xs font-bold text-text-primary mb-1.5">
                        {lang === "hi" ? "आपका शुभ नाम *" : "Your Name *"}
                      </label>
                      <input
                        id="quickName"
                        type="text"
                        value={quickName}
                        onChange={(e) => setQuickName(e.target.value)}
                        placeholder={lang === "hi" ? "उदा. मनोज शर्मा" : "e.g. Manoj Sharma"}
                        className="w-full px-4 py-3.5 rounded-xl bg-surface-elevated border border-surface-highlight text-text-primary text-sm focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald/40 placeholder:text-text-muted/50 transition-all"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="quickPhone" className="block text-xs font-bold text-text-primary mb-1.5">
                        {lang === "hi" ? "मोबाइल / व्हाट्सएप नंबर *" : "Phone / WhatsApp Number *"}
                      </label>
                      <input
                        id="quickPhone"
                        type="tel"
                        value={quickPhone}
                        onChange={(e) => setQuickPhone(e.target.value)}
                        placeholder="+91 94158 XXXXX"
                        className="w-full px-4 py-3.5 rounded-xl bg-surface-elevated border border-surface-highlight text-text-primary text-sm focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald/40 placeholder:text-text-muted/50 transition-all font-mono"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 px-6 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-sm shadow-xl transition-all flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-50"
                  >
                    {submitting ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <Zap className="size-4" />
                    )}
                    <span>{t.contact.requestCallBtn}</span>
                  </button>

                  <div className="pt-1 text-center">
                    <span className="text-xs text-text-dim">
                      {lang === "hi" ? "या तुरंत बात करने के लिए कॉल करें:" : "Or call directly for immediate assistance:"}{" "}
                      <a href="tel:+919415848436" className="text-emerald font-bold hover:underline font-mono">
                        +91 94158 48436
                      </a>
                    </span>
                  </div>
                </form>
              ) : (
                /* Mode 2: Detailed Consultation Form */
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 animate-in fade-in">
                  <input type="text" {...register("honeypot")} className="hidden" tabIndex={-1} autoComplete="off" />

                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-text-primary">
                      {t.contact.formTitle}
                    </h3>
                    <p className="text-xs text-text-muted mt-1">
                      {lang === "hi"
                        ? "फॉर्म भरते ही आपकी विस्तृत आवश्यकताएं सीधे फाउंडर के पास पहुंच जाएंगी।"
                        : "Submit your details to receive a customized action plan and quote."}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {/* Full Name */}
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-bold text-text-primary mb-1.5">
                        {lang === "hi" ? "आपका पूरा नाम *" : "Your Full Name *"}
                      </label>
                      <input
                        id="fullName"
                        autoComplete="name"
                        {...register("fullName")}
                        placeholder={lang === "hi" ? "उदा. राजेश कुमार" : "e.g. Rajesh Kumar"}
                        className="w-full px-3.5 py-3 rounded-xl bg-surface-elevated border border-surface-highlight text-text-primary text-sm focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald/40 placeholder:text-text-muted/50 transition-all"
                      />
                      {errors.fullName && <p className="text-rose-400 text-xs mt-1 font-medium">{errors.fullName.message}</p>}
                    </div>

                    {/* Business Name */}
                    <div>
                      <label htmlFor="businessName" className="block text-xs font-bold text-text-primary mb-1.5">
                        {lang === "hi" ? "दुकान / बिज़नेस का नाम *" : "Business / Shop Name *"}
                      </label>
                      <input
                        id="businessName"
                        autoComplete="organization"
                        {...register("businessName")}
                        placeholder={lang === "hi" ? "उदा. कल्याण स्वीट्स" : "e.g. Kalyan Sweets"}
                        className="w-full px-3.5 py-3 rounded-xl bg-surface-elevated border border-surface-highlight text-text-primary text-sm focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald/40 placeholder:text-text-muted/50 transition-all"
                      />
                      {errors.businessName && <p className="text-rose-400 text-xs mt-1 font-medium">{errors.businessName.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone Number */}
                    <div>
                      <label htmlFor="phone" className="block text-xs font-bold text-text-primary mb-1.5">
                        {lang === "hi" ? "मोबाइल / व्हाट्सएप नंबर *" : "Phone / WhatsApp Number *"}
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        {...register("phone")}
                        placeholder="+91 94158 XXXXX"
                        className="w-full px-3.5 py-3 rounded-xl bg-surface-elevated border border-surface-highlight text-text-primary text-sm focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald/40 placeholder:text-text-muted/50 transition-all font-mono"
                      />
                      {errors.phone && <p className="text-rose-400 text-xs mt-1 font-medium">{errors.phone.message}</p>}
                    </div>

                    {/* City */}
                    <div>
                      <label htmlFor="city" className="block text-xs font-bold text-text-primary mb-1.5">
                        {lang === "hi" ? "शहर / क्षेत्र *" : "City / Location *"}
                      </label>
                      <input
                        id="city"
                        autoComplete="address-level2"
                        {...register("city")}
                        placeholder={lang === "hi" ? "उदा. लखनऊ / गोरखपुर" : "e.g. Lucknow / Gorakhpur"}
                        className="w-full px-3.5 py-3 rounded-xl bg-surface-elevated border border-surface-highlight text-text-primary text-sm focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald/40 placeholder:text-text-muted/50 transition-all"
                      />
                      {errors.city && <p className="text-rose-400 text-xs mt-1 font-medium">{errors.city.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Category */}
                    <div>
                      <label htmlFor="businessCategory" className="block text-xs font-bold text-text-primary mb-1.5">
                        {lang === "hi" ? "बिज़नेस श्रेणी" : "Business Category"}
                      </label>
                      <select
                        id="businessCategory"
                        {...register("businessCategory")}
                        className="w-full px-3.5 py-3 rounded-xl bg-surface-elevated border border-surface-highlight text-text-primary text-sm focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald/40 transition-all"
                      >
                        <option value="Retail / Shop">{lang === "hi" ? "दुकान / रिटेल स्टोर" : "Retail Shop / Store"}</option>
                        <option value="Clinic / Hospital">{lang === "hi" ? "डॉक्टर / क्लिनिक / अस्पताल" : "Clinic / Healthcare"}</option>
                        <option value="Coaching / School">{lang === "hi" ? "कोचिंग / स्कूल" : "Coaching / Education"}</option>
                        <option value="Restaurant / Cafe">{lang === "hi" ? "होटल / रेस्टोरेंट / बेकरी" : "Restaurant / Food"}</option>
                        <option value="Service / Agency">{lang === "hi" ? "लोकल सर्विस प्रोवाइडर" : "Local Service Provider"}</option>
                        <option value="Other">{lang === "hi" ? "अन्य व्यवसाय" : "Other Business"}</option>
                      </select>
                    </div>

                    {/* Service Required */}
                    <div>
                      <label htmlFor="serviceRequired" className="block text-xs font-bold text-text-primary mb-1.5">
                        {lang === "hi" ? "वांछित सेवा" : "Required Service"}
                      </label>
                      <select
                        id="serviceRequired"
                        {...register("serviceRequired")}
                        className="w-full px-3.5 py-3 rounded-xl bg-surface-elevated border border-surface-highlight text-text-primary text-sm focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald/40 transition-all"
                      >
                        <option value="Google Business Profile">{lang === "hi" ? "Google Maps / GBP सेटअप" : "Google Business Profile"}</option>
                        <option value="Starter Plan (500)">{lang === "hi" ? "स्टार्टर प्लान (₹500)" : "Starter Plan (₹500)"}</option>
                        <option value="Full Growth Plan (999)">{lang === "hi" ? "फुल ग्रोथ प्लान (₹999)" : "Full Growth Plan (₹999)"}</option>
                        <option value="Business Website">{lang === "hi" ? "बिज़नेस वेबसाइट निर्माण" : "Business Website"}</option>
                        <option value="WhatsApp Automation">{lang === "hi" ? "व्हाट्सएप AI ऑटोमेशन" : "WhatsApp AI Automation"}</option>
                        <option value="Data / Other">{lang === "hi" ? "डेटा क्लीनिंग / अन्य सेवा" : "Data / Other Service"}</option>
                      </select>
                    </div>
                  </div>

                  {/* Requirements Message */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-bold text-text-primary mb-1.5">
                      {lang === "hi" ? "अपनी आवश्यकताएं बताएं *" : "Brief Requirements *"}
                    </label>
                    <textarea
                      id="message"
                      {...register("message")}
                      rows={3}
                      placeholder={lang === "hi" ? "जैसे: मेरी दुकान Google Maps पर नहीं दिखती है, मुझे नया सेटअप करवाना है।" : "e.g. Need to set up Google Business Profile for our clinic."}
                      className="w-full px-3.5 py-3 rounded-xl bg-surface-elevated border border-surface-highlight text-text-primary text-sm focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald/40 placeholder:text-text-muted/50 transition-all"
                    />
                    {errors.message && <p className="text-rose-400 text-xs mt-1 font-medium">{errors.message.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 px-6 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-sm shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 active:scale-[0.98]"
                  >
                    {submitting ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <Send className="size-4" />
                    )}
                    <span>
                      {lang === "hi" ? "फ्री ऑडिट के लिए सबमिट करें (व्हाट्सएप कनेक्ट)" : "Submit & Connect via WhatsApp"}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
