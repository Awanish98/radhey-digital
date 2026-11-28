"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { BookOpen, Clock, ArrowRight, CheckCircle2, X, Sparkles, MessageSquare } from "lucide-react";

interface ArticleDetail {
  slug: string;
  titleEn: string;
  titleHi: string;
  readTime: string;
  date: string;
  summaryEn: string;
  summaryHi: string;
  contentEn: string[];
  contentHi: string[];
}

const articles: ArticleDetail[] = [
  {
    slug: "how-to-add-shop-to-google-maps",
    titleEn: "Step-by-Step Guide: How to Add Your Shop to Google Maps Correctly",
    titleHi: "गूगल मैप्स पर अपनी दुकान कैसे जोड़ें: संपूर्ण गाइड (Step-by-Step)",
    readTime: "5 min read",
    date: "November 2026",
    summaryEn: "Learn the exact process of creating a Google Business Profile, setting doorstep GPS pins, avoiding common mistakes, and getting verified.",
    summaryHi: "Google Business Profile बनाने, सही GPS पिन लगाने, सामान्य गलतियों से बचने और वेरिफिकेशन प्रक्रिया की पूरी जानकारी।",
    contentHi: [
      "1. आधिकारिक गूगल बिज़नेस प्रोफाइल पोर्टल पर जाएं और अपने मुख्य व्यावसायिक जीमेल खाते से लॉगिन करें।",
      "2. दुकान का वही नाम लिखें जो आपके बाहर लगे बोर्ड पर लिखा है। नाम में अतिरिक्त कीवर्ड्स न भरें।",
      "3. सबसे उपयुक्त प्राथमिक श्रेणी (Primary Category) चुनें, जैसे 'किराना स्टोर' या 'डेंटल क्लिनिक'।",
      "4. गूगल मैप्स सैटेलाइट व्यू में जाकर पिन को ठीक दुकान के मुख्य प्रवेश द्वार पर ड्रैग करके सेट करें।",
      "5. खुलने का समय, फोन नंबर और दुकान के बोर्ड व अंदरूनी हिस्से की 5 स्पष्ट तस्वीरें अपलोड करें।",
      "6. गूगल द्वारा दिए गए वीडियो या फोन नंबर विकल्प से आधिकारिक वेरिफिकेशन पूर्ण करें।"
    ],
    contentEn: [
      "1. Visit google.com/business and log in with your primary business Gmail account.",
      "2. Enter your exact business name as displayed on your physical exterior signboard. Do not add fake keywords.",
      "3. Choose the most precise primary business category matching your actual operations.",
      "4. Open satellite map view and drag the red pin directly to your store's entrance.",
      "5. Configure working hours, contact numbers, and upload 5 crisp photos of your storefront and interior.",
      "6. Complete official verification using Google's video recording or SMS code protocol."
    ]
  },
  {
    slug: "google-business-profile-verification-guide",
    titleEn: "Demystifying Google Business Profile Verification: Video vs SMS",
    titleHi: "गूगल बिजनेस प्रोफाइल वेरिफिकेशन: वीडियो वेरिफिकेशन कैसे पास करें?",
    readTime: "6 min read",
    date: "November 2026",
    summaryEn: "Understand Google's video verification guidelines, what shop signage and legal documents to show, and why postcard verification is changing.",
    summaryHi: "वीडियो वेरिफिकेशन के समय साइनबोर्ड और दुकान के अंदर क्या दिखाना होता है, और किन सावधानियों से प्रोफाइल तुरंत अप्रूव होती है।",
    contentHi: [
      "1. वीडियो रिकॉर्डिंग शुरू करने से पहले दुकान की सभी लाइटें जलाएं और बाहर का बोर्ड साफ रखें।",
      "2. बाहर सड़क और आसपास की जानी-पहचानी दुकानों को दिखाते हुए अपनी दुकान के नाम वाले बोर्ड पर आएं।",
      "3. ताला खोलते हुए या चाबी लगाते हुए दुकान के अंदर प्रवेश का अखंड (Unbroken continuous) वीडियो बनाएं।",
      "4. अंदर रखा बिल बुक, पीओएस मशीन, जीएसटी प्रमाणपत्र या रेंट एग्रीमेंट कैमरे के सामने 5 सेकंड स्थिर दिखाएं।",
      "5. वीडियो को एक ही शॉट में 1 से 2 मिनट के अंदर सबमिट करें। 24 से 48 घंटे में गूगल अप्रूव कर देता है।"
    ],
    contentEn: [
      "1. Ensure adequate lighting and check that your exterior signboard is cleanly visible before recording.",
      "2. Start from the street showing nearby landmarks and pan smoothly to your official storefront sign.",
      "3. Walk continuously through the entrance to demonstrate your physical authority and access.",
      "4. Hold your trade license, GST certificate, bill book, or payment machine in clear focus for 5 seconds.",
      "5. Submit the continuous recording in a single unbroken take. Approval typically takes 24 to 48 hours."
    ]
  },
  {
    slug: "why-every-local-business-needs-a-website",
    titleEn: "Why Every Indian Local Shop & Clinic Needs Its Own Website in 2026",
    titleHi: "2026 में हर स्थानीय दुकान और क्लिनिक के लिए अपनी वेबसाइट क्यों ज़रूरी है?",
    readTime: "4 min read",
    date: "November 2026",
    summaryEn: "Why depending solely on third-party platforms is risky, and how a fast Next.js website with direct WhatsApp connect boosts local profits.",
    summaryHi: "बिना किसी कमीशन के सीधे व्हाट्सएप पर ग्राहक पाने और अपने ब्रांड की डिजिटल साख बनाने के लिए वेबसाइट के फायदे।",
    contentHi: [
      "1. थर्ड-पार्टी एग्रीगेटर्स 20% से 30% कमीशन लेते हैं, जबकि अपनी वेबसाइट पर 100% मुनाफा आपका रहता है।",
      "2. ग्राहक किसी भी समय आपकी वेबसाइट पर उत्पादों की सूची देखकर एक क्लिक में सीधे व्हाट्सएप पर ऑर्डर कर सकते हैं।",
      "3. एक आधुनिक और सुपरफास्ट वेबसाइट से स्थानीय बाजार में आपके ब्रांड की विश्वसनीयता कई गुना बढ़ जाती है।",
      "4. Google Search में वेबसाइट होने से आपकी Google Business Profile की रैंकिंग भी तेजी से बेहतर होती है।"
    ],
    contentEn: [
      "1. Third-party platforms take 20-30% in fees, whereas orders via your own website keep 100% of the margins.",
      "2. Customers can browse your complete product/services catalog 24/7 and place orders directly on WhatsApp.",
      "3. Having an official, blazing-fast web page builds immense credibility and prestige over competitors.",
      "4. Having an authoritative domain attached to your Google Business Profile significantly boosts local ranking."
    ]
  },
  {
    slug: "common-google-maps-mistakes-to-avoid",
    titleEn: "Top 5 Google Business Profile Mistakes That Cause Suspensions",
    titleHi: "5 बड़ी गलतियां जिनकी वजह से गूगल प्रोफाइल सस्पेंड (Block) हो जाती है",
    readTime: "5 min read",
    date: "November 2026",
    summaryEn: "Avoid buying fake reviews, keyword stuffing in business names, multiple virtual addresses, and changing core categories repeatedly.",
    summaryHi: "फर्जी रिव्यू खरीदना, नाम में जबरन कीवर्ड्स भरना और बार-बार कैटेगरी बदलने से बचें ताकि आपकी प्रोफाइल कभी ब्लॉक न हो।",
    contentHi: [
      "1. नाम में जबरन कीवर्ड्स जोड़ना (जैसे 'राजेश स्वीट्स - बेस्ट समोसा इन लखनऊ')। गूगल इसे स्पैम मानकर ब्लॉक करता है।",
      "2. पैसे देकर फर्जी रिव्यू खरीदना। गूगल का AI संदिग्ध अकाउंट्स को पहचानकर प्रोफाइल को हमेशा के लिए सस्पेंड कर देता है।",
      "3. एक ही पते पर कई फर्जी प्रोफाइल बनाना या वर्चुअल ऑफिस का पता देना।",
      "4. प्राथमिक श्रेणी (Primary Category) को बार-बार बदलना। हर बदलाव पर दोबारा वेरिफिकेशन मांग सकता है।",
      "5. फोन नंबर बार-बार बदलना या असत्यापित नंबर डालना।"
    ],
    contentEn: [
      "1. Keyword stuffing in your registered name (e.g., 'Rajesh Sweets - Best Samosa in City'). This triggers instant suspension.",
      "2. Purchasing fake bot reviews. Google's anti-fraud algorithm detects unnatural velocity and bans the listing.",
      "3. Creating multiple listings at the same address or utilizing virtual shared mailboxes.",
      "4. Changing primary categories repeatedly, which forces immediate re-verification.",
      "5. Inconsistent phone numbers that don't match your official registration documents."
    ]
  },
  {
    slug: "how-local-seo-drives-genuine-calls",
    titleEn: "How Local SEO Converts Nearby Searches Into Genuine Paying Customers",
    titleHi: "लोकल SEO से कैसे आपके फोन पर वास्तविक ग्राहकों के कॉल आते हैं?",
    readTime: "5 min read",
    date: "November 2026",
    summaryEn: "The anatomy of 'Near Me' searches, local citations, customer reviews, and photo updates that influence local map positioning.",
    summaryHi: "आसपास के 5 से 10 किलोमीटर के दायरे में ग्राहकों को आकर्षित करने और फोन कॉल्स बढ़ाने के व्यावहारिक तरीके।",
    contentHi: [
      "1. 'नियर मी' सर्च में वही दुकानें सबसे ऊपर आती हैं जिनका पता, नाम और फोन नंबर हर जगह 100% एक जैसा हो (NAP)।",
      "2. हर हफ्ते दुकान और नए सामान की 2-3 नई तस्वीरें अपलोड करने से गूगल को पता चलता है कि दुकान सक्रिय है।",
      "3. संतुष्ट ग्राहकों से बिलिंग काउंटर पर ही 10 सेकंड में रिव्यू के लिए विनम्र अनुरोध करें।",
      "4. हर रिव्यू पर दुकानदार का व्यक्तिगत धन्यवाद उत्तर नए ग्राहकों में बहुत भरोसा जगाता है।"
    ],
    contentEn: [
      "1. 'Near me' searches prioritize businesses with 100% NAP consistency (Name, Address, Phone) across the web.",
      "2. Uploading fresh storefront and product photos weekly signals active operational vitality to Google's ranking bot.",
      "3. Requesting authentic reviews from pleased customers right at the billing counter with a QR stand.",
      "4. Thoughtful owner responses to every review build trust for subsequent local searchers."
    ]
  },
];

export default function BlogPage() {
  const { lang } = useLanguage();
  const [activeArticle, setActiveArticle] = useState<ArticleDetail | null>(null);

  // Close modal on Escape key and lock body scroll
  useEffect(() => {
    if (!activeArticle) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveArticle(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [activeArticle]);

  return (
    <div className="bg-obsidian min-h-screen">
      <section className="pt-16 pb-16 border-b border-surface-border text-center max-w-4xl mx-auto px-4 space-y-4">
        <span className="text-xs font-bold text-mint uppercase tracking-wider">
          {lang === "hi" ? "ज्ञानकोष एवं गाइड" : "Knowledge Base & Educational Guides"}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight">
          {lang === "hi"
            ? "लोकल बिज़नेस के लिए व्यावहारिक डिजिटल मार्गदर्शिका"
            : "Practical Digital Guides for Local Business Growth"}
        </h1>
        <p className="text-sm text-text-muted max-w-2xl mx-auto leading-relaxed">
          {lang === "hi"
            ? "बिना किसी बनावटीपन के—गूगल मैप्स, लोकल SEO, और डिजिटल टूल्स के बारे में सच्ची और उपयोगी जानकारी।"
            : "Original, practical advice on Google Maps optimization, local SEO compliance, and business websites."}
        </p>
      </section>

      {/* Articles Grid */}
      <section className="py-16 max-w-5xl mx-auto px-4 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((art) => (
            <article
              key={art.slug}
              className="p-8 rounded-3xl bg-surface-card border border-surface-border hover:border-emerald/40 transition-all flex flex-col justify-between space-y-6 shadow-xl group"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs text-text-muted">
                  <span className="text-mint font-semibold">{art.date}</span>
                  <span>•</span>
                  <span>{art.readTime}</span>
                </div>

                <h2 className="text-lg font-bold text-text-primary group-hover:text-emerald transition-colors leading-snug">
                  {lang === "hi" ? art.titleHi : art.titleEn}
                </h2>

                <p className="text-xs text-text-muted leading-relaxed">
                  {lang === "hi" ? art.summaryHi : art.summaryEn}
                </p>
              </div>

              <div className="pt-4 border-t border-surface-border flex items-center justify-between">
                <button
                  onClick={() => setActiveArticle(art)}
                  className="text-xs font-bold text-emerald hover:text-mint inline-flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-emerald rounded-lg py-1 px-2"
                >
                  <span>{lang === "hi" ? "पूरी गाइड पढ़ें" : "Read Full Guide"}</span>
                  <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
                <span className="text-xs text-text-muted">Radhey Digital</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Article Detail Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-article-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/85 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div className="bg-surface-elevated border border-surface-highlight max-w-2xl w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto relative animate-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between gap-4 border-b border-surface-border pb-4">
              <div>
                <span className="text-xs text-mint font-bold uppercase tracking-wider block">
                  {activeArticle.readTime} • {activeArticle.date}
                </span>
                <h3 id="modal-article-title" className="text-xl sm:text-2xl font-bold text-text-primary mt-1">
                  {lang === "hi" ? activeArticle.titleHi : activeArticle.titleEn}
                </h3>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="p-2 rounded-xl bg-surface-card border border-surface-border text-text-primary hover:text-emerald hover:border-emerald/40 transition-colors shrink-0 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:outline-none"
                aria-label="Close Guide"
              >
                <X className="size-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-text-muted italic border-l-2 border-emerald pl-3 leading-relaxed">
              {lang === "hi" ? activeArticle.summaryHi : activeArticle.summaryEn}
            </p>

            <div className="space-y-3 pt-2">
              <h4 className="text-sm font-bold text-text-primary">
                {lang === "hi" ? "मुख्य चरण एवं दिशानिर्देश:" : "Step-by-Step Practical Instructions:"}
              </h4>
              <div className="space-y-2.5">
                {(lang === "hi" ? activeArticle.contentHi : activeArticle.contentEn).map((point, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-muted leading-relaxed p-2.5 rounded-xl bg-surface-card border border-surface-border/50">
                    <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-text-muted">
                {lang === "hi" ? "कोई सवाल है? सीधे फाउंडर से पूछें:" : "Questions? Consult founder directly:"}
              </div>
              <a
                href="https://wa.me/919415848436?text=Hello%20Awanish,%20I%20have%20a%20question%20regarding%20your%20guide."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald text-obsidian font-bold text-xs flex items-center justify-center gap-2"
              >
                <MessageSquare className="size-3.5" />
                <span>{lang === "hi" ? "व्हाट्सएप पर पूछें" : "Ask on WhatsApp"}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
