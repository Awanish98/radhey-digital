"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import {
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Phone,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Camera,
  Clock,
  Star,
  Search,
  Check,
  Building,
} from "lucide-react";

export default function GoogleBusinessProfilePage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28 border-b border-surface-border">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald/15 blur-[130px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="flex items-center justify-center gap-2 text-xs text-text-muted mb-2">
            <Link href="/services" className="hover:text-emerald transition-colors">
              ← {lang === "hi" ? "सभी सेवाएं" : "All Services"}
            </Link>
            <span>/</span>
            <span className="text-mint font-semibold">Google Business Profile</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald/30 bg-emerald/10 text-xs font-semibold text-mint">
            <span>📍 {lang === "hi" ? "गूगल बिज़नेस प्रोफाइल एवं मैप्स सेवा" : "Google Business Profile & Map Services"}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-primary tracking-tight leading-[1.14]">
            {lang === "hi" ? (
              <>
                Google Maps पर आपकी दुकान और बिज़नेस,{" "}
                <span className="bg-gradient-to-r from-emerald to-mint bg-clip-text text-transparent">
                  100% सटीक और पूर्ण।
                </span>
              </>
            ) : (
              <>
                Put Your Local Business on Google Maps with{" "}
                <span className="bg-gradient-to-r from-emerald to-mint bg-clip-text text-transparent">
                  Total Precision & Trust.
                </span>
              </>
            )}
          </h1>

          <p className="text-base sm:text-lg text-text-muted leading-relaxed max-w-3xl mx-auto">
            {lang === "hi"
              ? "नई प्रोफाइल का सही निर्माण, पुराने गलत पते व फोन नंबर का सुधार, सामान व सेवाओं की लिस्टिंग और आधिकारिक गूगल वेरिफिकेशन में सम्पूर्ण तकनीकी सहायता।"
              : "Professional creation, inaccurate GPS pin corrections, product catalog uploads, and step-by-step guidance through official Google verification."}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20to%20setup/optimize%20my%20Google%20Business%20Profile."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-sm shadow-[0_0_25px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="size-5 shrink-0" />
              <span>{lang === "hi" ? "व्हाट्सएप पर फ्री ऑडिट लें" : "Claim Free Profile Audit on WhatsApp"}</span>
            </a>

            <Link
              href="/pricing"
              className="w-full sm:w-auto px-7 py-4 rounded-xl border border-surface-border bg-surface-card hover:bg-surface-elevated text-text-primary font-bold text-sm transition-colors text-center"
            >
              <span>{lang === "hi" ? "प्लान देखें (₹500 व ₹999)" : "View Plans (₹500 & ₹999)"}</span>
            </Link>
          </div>

          <p className="text-xs text-text-muted pt-2 font-medium">
            {lang === "hi" ? "फाउंडर अवनीश कुमार से सीधा मार्गदर्शन: +91 94158 48436" : "Direct Guidance with Founder Awanish Kumar: +91 94158 48436"}
          </p>
        </div>
      </section>

      {/* What is Google Business Profile & Why It Matters */}
      <section className="py-16 md:py-24 bg-surface/30 border-b border-surface-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <span className="text-xs font-bold text-emerald uppercase tracking-wider">
                {lang === "hi" ? "गूगल बिज़नेस प्रोफाइल क्या है?" : "What is Google Business Profile?"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
                {lang === "hi"
                  ? "गूगल मैप्स और सर्च पर आपकी आधिकारिक डिजिटल दुकान"
                  : "Your Official Digital Storefront on Google Search & Maps"}
              </h2>
              <p className="text-sm text-text-muted leading-relaxed">
                {lang === "hi"
                  ? "Google Business Profile (पहले Google My Business) गूगल का एक मुफ्त टूल है जो आपकी स्थानीय दुकान, क्लिनिक या कंपनी को Google Maps और Search परिणामों में प्रदर्शित करता है। जब कोई ग्राहक 'मेरे पास किराना दुकान', 'डेंटल क्लिनिक' या आपका नाम खोजता है, तो गूगल आपकी प्रोफाइल दिखाता है।"
                  : "Google Business Profile is the official tool that displays your physical shop, clinic, or service on Google Maps and Local Search. When nearby customers search for 'shops near me' or your business name, Google shows your profile with directions, phone number, and hours."}
              </p>
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center gap-2.5 text-xs text-text-primary">
                  <CheckCircle2 className="size-4 text-emerald" />
                  <span>{lang === "hi" ? "80%+ ग्राहक किसी दुकान पर जाने से पहले गूगल पर समय और रिव्यू देखते हैं।" : "Over 80% of customers check hours and photos on Google Maps before visiting."}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-text-primary">
                  <CheckCircle2 className="size-4 text-emerald" />
                  <span>{lang === "hi" ? "सटीक प्रोफाइल होने से ग्राहक फोन करने या दुकान आने में हिचकिचाते नहीं।" : "Complete listings build instant credibility and turn browsers into walking buyers."}</span>
                </div>
              </div>
            </div>

            {/* Why Local Businesses Need It (4 Blocks) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-surface-card border border-surface-border space-y-2">
                <MapPin className="size-6 text-emerald" />
                <h4 className="text-sm font-bold text-text-primary">{lang === "hi" ? "सटीक नेविगेशन" : "Doorstep Navigation"}</h4>
                <p className="text-xs text-text-muted leading-relaxed">{lang === "hi" ? "ग्राहक बिना किसी से रास्ता पूछे सीधे दुकान पर आते हैं।" : "Direct GPS directions straight to your door without confusion."}</p>
              </div>

              <div className="p-5 rounded-2xl bg-surface-card border border-surface-border space-y-2">
                <Phone className="size-6 text-mint" />
                <h4 className="text-sm font-bold text-text-primary">{lang === "hi" ? "डायरेक्ट कॉल" : "One-Tap Calls"}</h4>
                <p className="text-xs text-text-muted leading-relaxed">{lang === "hi" ? "गूगल सर्च से सीधे आपके मोबाइल पर कॉल आती है।" : "Customers can call you with a single tap from search results."}</p>
              </div>

              <div className="p-5 rounded-2xl bg-surface-card border border-surface-border space-y-2">
                <Camera className="size-6 text-emerald" />
                <h4 className="text-sm font-bold text-text-primary">{lang === "hi" ? "दुकान व सामान की फोटो" : "Visual Catalog"}</h4>
                <p className="text-xs text-text-muted leading-relaxed">{lang === "hi" ? "दुकान का बोर्ड, अंदर की व्यवस्था और सामान की तस्वीरें।" : "High-resolution photos showcasing your signboard and products."}</p>
              </div>

              <div className="p-5 rounded-2xl bg-surface-card border border-surface-border space-y-2">
                <Star className="size-6 text-mint" />
                <h4 className="text-sm font-bold text-text-primary">{lang === "hi" ? "ग्राहकों का विश्वास" : "Authentic Reputation"}</h4>
                <p className="text-xs text-text-muted leading-relaxed">{lang === "hi" ? "संतुष्ट ग्राहकों की रेटिंग आपकी विश्वसनीयता बढ़ाती है।" : "Build lasting local reputation from verified satisfied patrons."}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Step-by-Step Optimization Spectrum */}
      <section className="py-20 bg-obsidian border-b border-surface-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-extrabold text-text-primary">
              {lang === "hi" ? "हम आपकी प्रोफाइल में क्या-क्या ठीक और सेट करते हैं?" : "What Exactly Do We Configure & Optimize?"}
            </h2>
            <p className="text-sm text-text-muted">
              {lang === "hi"
                ? "केवल नाम जोड़ना काफी नहीं है। हम हर एक सेटिंग को गूगल के दिशानिर्देशों के अनुसार पेशेवर तरीके से तैयार करते हैं।"
                : "A half-filled profile doesn't rank. We configure every attribute according to official Google best practices."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3">
              <span className="text-xs font-mono text-emerald font-bold">01 / CREATION & CLAIM</span>
              <h3 className="text-base font-bold text-text-primary">
                {lang === "hi" ? "प्रोफाइल निर्माण या ओनरशिप क्लेम" : "Profile Setup or Ownership Claim"}
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">
                {lang === "hi"
                  ? "अगर आपकी दुकान गूगल पर नहीं है, तो शुरू से बनाते हैं। अगर पहले से किसी ने बना दी है, तो उसका मालिकाना हक आपके ईमेल पर वापस दिलाते हैं।"
                  : "Creating new business profiles from scratch or claiming ownership of existing unmanaged listings on Google."}
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3">
              <span className="text-xs font-mono text-emerald font-bold">02 / CATEGORY MATCHING</span>
              <h3 className="text-base font-bold text-text-primary">
                {lang === "hi" ? "सटीक बिज़नेस कैटेगरी का चुनाव" : "Primary & Secondary Categories"}
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">
                {lang === "hi"
                  ? "सही मुख्य कैटेगरी (Primary Category) चुनना सबसे महत्वपूर्ण है। गलत कैटेगरी से ग्राहक नहीं मिल पाते। हम सहायक कैटेगरी भी जोड़ते हैं।"
                  : "Selecting the precise primary category and relevant secondary subcategories to ensure visibility in exact search queries."}
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3">
              <span className="text-xs font-mono text-emerald font-bold">03 / GPS PIN ACCURACY</span>
              <h3 className="text-base font-bold text-text-primary">
                {lang === "hi" ? "सटीक GPS पिन व सर्विस एरिया" : "GPS Pin Accuracy & Service Radius"}
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">
                {lang === "hi"
                  ? "गूगल मैप्स पर पिन को दुकान के मुख्य गेट पर सेट करते हैं। यदि आप होम डिलीवरी या ऑन-साइट सेवा देते हैं, तो सर्विस एरिया निर्धारित करते हैं।"
                  : "Calibrating the exact GPS coordinates to your physical entrance and defining appropriate local delivery/service boundaries."}
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3">
              <span className="text-xs font-mono text-emerald font-bold">04 / HOURS & SPECIAL DAYS</span>
              <h3 className="text-base font-bold text-text-primary">
                {lang === "hi" ? "खुलने का समय व त्योहारों की छुट्टी" : "Operating Hours & Festival Schedules"}
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">
                {lang === "hi"
                  ? "दुकान के सातों दिनों का सही समय सेट करते हैं। त्योहारों (दीवाली, होली, ईद) पर स्पेशल वर्किंग आवर्स सेट करने की ट्रेनिंग देते हैं।"
                  : "Configuring regular weekly opening hours and special festival/holiday operating schedules to avoid frustrated visitors."}
              </p>
            </div>

            {/* Step 5 */}
            <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3">
              <span className="text-xs font-mono text-emerald font-bold">05 / PRODUCTS & SERVICES</span>
              <h3 className="text-base font-bold text-text-primary">
                {lang === "hi" ? "सामान व सेवाओं का पूरा कैटलॉग" : "Products & Services Catalog"}
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">
                {lang === "hi"
                  ? "आपकी दुकान में क्या-क्या सामान या सेवाएं मिलती हैं, उनकी पूरी लिस्ट फोटो और मूल्य के साथ जोड़ते हैं ताकि ग्राहक सीधे देखकर आएं।"
                  : "Adding your complete service menu and product offerings with clear descriptions and pricing for direct buyer discovery."}
              </p>
            </div>

            {/* Step 6 */}
            <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-3">
              <span className="text-xs font-mono text-emerald font-bold">06 / VERIFICATION GUIDANCE</span>
              <h3 className="text-base font-bold text-text-primary">
                {lang === "hi" ? "आधिकारिक वेरिफिकेशन में सहायता" : "Official Verification Assistance"}
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">
                {lang === "hi"
                  ? "गूगल वीडियो वेरिफिकेशन या कोड वेरिफिकेशन में कौन से दस्तावेज दिखाने हैं, साइनबोर्ड कैसे रिकॉर्ड करना है—पूरी तैयारी करवाते हैं।"
                  : "Guiding you through Google's video verification, SMS code, or postcard process so your listing is successfully approved."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Truth About Verification & Google Policies (Mandatory Clarity) */}
      <section className="py-16 bg-surface-card border-b border-surface-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3 text-mint">
            <ShieldCheck className="size-8" />
            <h3 className="text-xl sm:text-2xl font-bold text-text-primary">
              {lang === "hi" ? "सच्चाई: गूगल वेरिफिकेशन और रैंकिंग की वास्तविक नीति" : "The Truth About Google Verification & Rankings"}
            </h3>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-text-muted leading-relaxed">
            <p>
              {lang === "hi"
                ? "कई फर्जी एजेंसियां दुकानदारों से वादा करती हैं कि 'हम 1 घंटे में गारंटीड नंबर 1 रैंक दिला देंगे' या 'हम बिना किसी कागजात के वेरिफाई करवा देंगे'। कृपया ऐसे दावों से सावधान रहें।"
                : "Many unverified agencies claim 'Guaranteed #1 Rank' or 'Instant Automated Verification'. Google strictly prohibits paid rankings or unauthorized verification bypassing."}
            </p>
            <p>
              {lang === "hi"
                ? "गूगल एक वैश्विक कंपनी है और प्रोफाइल की जांच व रैंकिंग का फैसला सिर्फ गूगल के एल्गोरिदम करते हैं। Radhey Digital यह सुनिश्चित करता है कि आपकी प्रोफाइल तकनीकी रूप से इतनी सटीक और नियमों के अनुकूल हो कि गूगल उसे आसानी से स्वीकार करे और स्थानीय ग्राहकों को आपकी दुकान दिखाए।"
                : "Google's internal algorithms evaluate local search relevance, distance, and business prominence. Our role as technical specialists is to provide 100% compliance, optimal metadata, accurate coordinates, and legitimate guidance so your business enjoys the strongest organic foundation."}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-elevated border border-surface-border flex items-center justify-between flex-wrap gap-4">
            <div className="text-xs">
              <span className="text-text-primary font-bold block">{lang === "hi" ? "शुरुआती प्लान मात्र ₹500 से" : "Introductory Plan from ₹500"}</span>
              <span className="text-text-muted">{lang === "hi" ? "पारदर्शी फीस, कोई बाद का छुपा हुआ शुल्क नहीं।" : "Honest pricing with no hidden charges."}</span>
            </div>
            <a
              href="https://wa.me/919415848436?text=Hello%20Awanish,%20I%20want%20to%20get%20my%20business%20profile%20verified."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg bg-emerald text-obsidian font-bold text-xs shadow hover:bg-emerald/90 transition-colors"
            >
              {lang === "hi" ? "व्हाट्सएप पर बात करें →" : "Consult on WhatsApp →"}
            </a>
          </div>
        </div>
      </section>

      {/* Review Management Guidance */}
      <section className="py-16 md:py-24 bg-obsidian border-b border-surface-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">
              {lang === "hi" ? "सच्चे रिव्यू पाने और संभालने की नीति" : "Ethical Review Collection Strategy"}
            </h2>
            <p className="text-xs sm:text-sm text-text-muted">
              {lang === "hi"
                ? "फर्जी रिव्यू खरीदने से प्रोफाइल हमेशा के लिए सस्पेंड हो सकती है। हम आपको अपने वास्तविक संतुष्ट ग्राहकों से रिव्यू पाने का आसान तरीका देते हैं।"
                : "Purchasing fake reviews violates Google policy and causes permanent suspension. We provide scannable QR stands and templates to invite authentic feedback."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-2">
              <span className="text-emerald font-bold text-lg">1. QR कोड स्टैंड</span>
              <h4 className="text-sm font-bold text-text-primary">{lang === "hi" ? "काउंटर पर QR कोड" : "Countertop QR Stand"}</h4>
              <p className="text-xs text-text-muted">{lang === "hi" ? "ग्राहक काउंटर पर बिल देते समय 5 सेकंड में स्कैन करके 5-स्टार रेटिंग दे सकते हैं।" : "Customers scan your direct review QR code at checkout in seconds."}</p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-2">
              <span className="text-mint font-bold text-lg">2. व्हाट्सएप लिंक</span>
              <h4 className="text-sm font-bold text-text-primary">{lang === "hi" ? "व्हाट्सएप थैंक यू मैसेज" : "WhatsApp Follow-up"}</h4>
              <p className="text-xs text-text-muted">{lang === "hi" ? "सामान खरीदने के बाद ग्राहक को धन्यवाद के साथ रिव्यू का सीधा लिंक भेजें।" : "Send polite thank-you notes with a single-click review link to satisfied clients."}</p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-card border border-surface-border space-y-2">
              <span className="text-emerald font-bold text-lg">3. जवाब देने का तरीका</span>
              <h4 className="text-sm font-bold text-text-primary">{lang === "hi" ? "हर रिव्यू पर उत्तर" : "Polite Owner Responses"}</h4>
              <p className="text-xs text-text-muted">{lang === "hi" ? "हर अच्छे और सामान्य रिव्यू पर धन्यवाद लिखें, जिससे नए ग्राहकों का भरोसा बढ़ता है।" : "Responding to all reviews shows Google and future customers that you care."}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Free Audit Conversion Banner */}
      <section className="py-20 bg-surface/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary">
            {lang === "hi" ? "क्या आपकी दुकान Google Maps पर सही दिख रही है?" : "Is Your Business Visible & Accurate on Google Maps?"}
          </h2>
          <p className="text-sm text-text-muted max-w-2xl mx-auto">
            {lang === "hi"
              ? "अपनी दुकान का नाम और शहर हमें व्हाट्सएप पर भेजें। हम आपकी वर्तमान प्रोफाइल की मुफ्त जांच (Free Audit) करके 2 घंटे में रिपोर्ट देंगे।"
              : "Send your business name and city on WhatsApp. We will audit your current Google listing and send you a free report within 2 hours."}
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20please%20audit%20my%20Google%20Business%20Profile."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-sm shadow-xl flex items-center justify-center gap-2"
            >
              <MessageSquare className="size-5 shrink-0" />
              <span>{lang === "hi" ? "मुफ्त ऑडिट के लिए व्हाट्सएप करें" : "Message on WhatsApp for Free Audit"}</span>
            </a>
            <a
              href="tel:+919415848436"
              className="w-full sm:w-auto px-6 py-4 rounded-xl border border-surface-border bg-surface-card text-text-primary font-bold text-sm hover:bg-surface-elevated transition-colors text-center"
            >
              <span>{lang === "hi" ? "फोन पर बात करें: +91 94158 48436" : "Call: +91 94158 48436"}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
