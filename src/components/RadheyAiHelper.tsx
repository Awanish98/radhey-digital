"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import {
  MessageSquare,
  X,
  Send,
  Phone,
  Sparkles,
  Bot,
  MapPin,
  TrendingUp,
  Zap,
  Globe,
  RotateCcw,
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
  AlertCircle,
  Star,
  Users,
} from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  time: string;
  chips?: string[];
  actions?: {
    label: string;
    href: string;
    isExternal?: boolean;
    icon?: "whatsapp" | "phone" | "link";
  }[];
}

const QUICK_TOPIC_PILLS_HI = [
  { label: "📍 गूगल मैप्स", query: "Google Maps पर दुकान कैसे जोड़ें?" },
  { label: "📈 #1 रैंकिंग", query: "गूगल सर्च में #1 रैंक कैसे करें?" },
  { label: "🤖 WhatsApp बॉट", query: "WhatsApp AI ऑटोमेशन कैसे काम करता है?" },
  { label: "🌐 वेबसाइट्स", query: "वेबसाइट बनवाने के क्या फायदे हैं?" },
  { label: "💰 खर्च व फीस", query: "राधे डिजिटल के क्या चार्ज और फीस हैं?" },
  { label: "⚠️ प्रोफाइल सस्पेंड", query: "अगर गूगल प्रोफाइल सस्पेंड हो जाए तो क्या करें?" },
  { label: "⭐ रिव्यूज व रेटिंग", query: "दुकान के लिए 5-स्टार रिव्यूज कैसे बढ़ाएं?" },
  { label: "🔍 फ्री ऑडिट", query: "दुकान का फ्री बिजनेस ऑडिट कैसे लें?" },
  { label: "📞 अवनीश कुमार", query: "फाउंडर अवनीश कुमार से सीधे बात करनी है" },
];

const QUICK_TOPIC_PILLS_EN = [
  { label: "📍 Google Maps", query: "How to list my shop on Google Maps?" },
  { label: "📈 Top Ranking", query: "How to rank in Google Local 3-Pack?" },
  { label: "🤖 WhatsApp AI", query: "How does WhatsApp AI automation work?" },
  { label: "🌐 Websites", query: "Why do I need a business website?" },
  { label: "💰 Pricing & Fees", query: "What are your charges and service plans?" },
  { label: "⚠️ Suspended Profile", query: "How to fix a suspended Google Business Profile?" },
  { label: "⭐ Reviews & Stars", query: "How to increase genuine 5-star reviews?" },
  { label: "🔍 Free Audit", query: "Claim my free 60-second business audit" },
  { label: "📞 Contact Founder", query: "I want to speak with founder Awanish Kumar" },
];

export interface RadheyAiModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Clean helper to parse **bold** and newlines without raw markdown asterisks
function FormattedMessageText({ text }: { text: string }) {
  const lines = text.split("\n");

  return (
    <div className="space-y-1">
      {lines.map((line, lIdx) => {
        if (!line.trim()) {
          return <div key={lIdx} className="h-1.5" />;
        }

        // Split by **bold** delimiters
        const parts = line.split(/(\*\*[^*]+\*\*)/g);

        return (
          <p key={lIdx} className="leading-relaxed">
            {parts.map((part, pIdx) => {
              if (part.startsWith("**") && part.endsWith("**")) {
                return (
                  <strong key={pIdx} className="font-bold text-text-primary">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return <span key={pIdx}>{part}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}

const getCurrentTime = () => {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const getInitialGreeting = (targetLang: "hi" | "en"): ChatMessage => {
  const greetingHi =
    "नमस्ते! राधे राधे! 🙏 मैं **राधेश्याम AI**, Radhey Digital का वर्चुअल बिजनेस सहायक हूँ।\n\nमैं आपकी दुकान, क्लिनिक या व्यापार को Google Maps पर शीर्ष स्थान पर लाने, 24/7 WhatsApp AI ऑटोमेशन और सुपरफास्ट वेबसाइट से ग्राहक बढ़ाने में मदद कर सकता हूँ।\n\nआप नीचे दिए गए किसी भी विषय पर टैप कर सकते हैं या अपना कोई भी सवाल यहाँ लिख सकते हैं!";

  const greetingEn =
    "Hello! 🙏 I am **Radhey AI**, your virtual growth assistant at Radhey Digital.\n\nI help local shops, clinics, and businesses dominate Google Maps (#1 rank), deploy 24/7 WhatsApp AI lead automation, and build high-converting websites.\n\nFeel free to tap any topic chip below or type any question in Hindi or English!";

  return {
    id: "initial-greeting",
    sender: "bot",
    text: targetLang === "hi" ? greetingHi : greetingEn,
    time: getCurrentTime(),
    actions: [
      {
        label: targetLang === "hi" ? "व्हाट्सएप पर सीधी बात" : "Chat on WhatsApp",
        href: "https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20need%20assistance.",
        isExternal: true,
        icon: "whatsapp",
      },
      {
        label: targetLang === "hi" ? "कॉल: +91 94158 48436" : "Call: +91 94158 48436",
        href: "tel:+919415848436",
        icon: "phone",
      },
    ],
  };
};

export function RadheyAiModal({ isOpen, onClose }: RadheyAiModalProps) {
  const { lang, toggleLang } = useLanguage();
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize or update greeting on language change
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 0 || prev.length === 1) {
        return [getInitialGreeting(lang)];
      }
      return prev;
    });
  }, [lang]);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isTyping]);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleResetChat = () => {
    setMessages([getInitialGreeting(lang)]);
    setInputMessage("");
  };

  const generateBotReply = (userQuery: string): ChatMessage => {
    const q = userQuery.toLowerCase().trim();
    const time = getCurrentTime();

    // 0. Warm Greetings / Namaste / Hello
    if (
      q === "hi" ||
      q === "hello" ||
      q === "hey" ||
      q.includes("namaste") ||
      q.includes("नमस्ते") ||
      q.includes("namaskar") ||
      q.includes("नमस्कार") ||
      q.includes("pranam") ||
      q.includes("प्रणाम") ||
      q.includes("radhey") ||
      q.includes("radhe") ||
      q.includes("राधे") ||
      q.includes("ram ram") ||
      q.includes("राम राम") ||
      q.includes("kaise ho") ||
      q.includes("shuru") ||
      q.includes("start")
    ) {
      const textHi =
        "नमस्ते! राधे राधे! 🙏\n\nस्वागत है आपका राधे डिजिटल पर! बताइए आज मैं आपके बिज़नेस के लिए क्या कर सकता हूँ?\n\n• **Google Maps** पर दुकान की नई लिस्टिंग या रैंकिंग सुधारना\n• **WhatsApp AI ऑटोमेशन** लगाना (ताकि रात में भी ग्राहक न छूटे)\n• **सुपरफास्ट वेबसाइट** बनवाना\n• अपनी प्रोफाइल का **100% फ्री ऑडिट** पाना\n\nआप नीचे दिए विकल्पों में से चुन सकते हैं!";
      const textEn =
        "Hello & Welcome! 🙏\n\nI am glad you are here at Radhey Digital! How can I assist your business growth today?\n\n• Setup or rank your shop on **Google Maps**\n• Deploy **24/7 WhatsApp AI automation**\n• Build a fast, high-converting **website**\n• Request a **free business audit**\n\nPick a quick topic below or type your inquiry!";
      return {
        id: Date.now().toString(),
        sender: "bot",
        text: lang === "hi" ? textHi : textEn,
        time,
        actions: [
          {
            label: lang === "hi" ? "व्हाट्सएप पर जुड़ें" : "Connect on WhatsApp",
            href: "https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20want%20to%20grow%20my%20business.",
            isExternal: true,
            icon: "whatsapp",
          },
        ],
      };
    }

    // 1. Google Maps / Add Listing / Doorstep Pin / GMB
    if (
      q.includes("maps") ||
      q.includes("मैप") ||
      q.includes("दुकान") ||
      q.includes("dukan") ||
      q.includes("dukaan") ||
      q.includes("shop") ||
      q.includes("store") ||
      q.includes("pin") ||
      q.includes("पिन") ||
      q.includes("list") ||
      q.includes("listing") ||
      q.includes("जोड़ें") ||
      q.includes("लोकेशन") ||
      q.includes("location") ||
      q.includes("gmb") ||
      q.includes("business profile")
    ) {
      const textHi =
        "📍 **Google Maps पर दुकान लाने की सही व प्रामाणिक प्रक्रिया:**\n\n1. **सटीक GPS द्वार पिन:** ग्राहक सीधे आपकी दुकान के सामने पहुंचे, किसी गलत गली या पीछे के रास्ते पर नहीं।\n2. **आधिकारिक सत्यापन (Verification):** Google Business Profile की नीतियों के तहत सही दस्तावेज व वीडियो सहायता।\n3. **साइनबोर्ड व स्टोर फोटो:** बाहरी मुख्य बोर्ड और इंटीरियर की हाई-रेजोल्यूशन तस्वीरें।\n4. **1-टैप डायरेक्ट कॉल:** स्थानीय ग्राहक एक क्लिक में सीधे आपको फोन कर सकें।\n\n⚡ शुरुआती जांच और परामर्श बिल्कुल फ्री है!";
      const textEn =
        "📍 **Accurate Google Maps Setup Process:**\n\n1. **Doorstep GPS Pin:** Accurate entrance pinning so customers arrive at your exact counter.\n2. **Official Verification:** Complete technical guidance following Google's verification standards.\n3. **Signage & High-Res Photos:** Exterior branding photos & updated operational hours.\n4. **1-Tap Direct Calls:** Frictionless connection with nearby searchers.\n\n⚡ The initial audit is 100% free with founder Awanish Kumar!";
      return {
        id: Date.now().toString(),
        sender: "bot",
        text: lang === "hi" ? textHi : textEn,
        time,
        actions: [
          {
            label: lang === "hi" ? "Google Maps सेटअप कराएं" : "Setup Google Maps",
            href: "https://wa.me/919415848436?text=Hello%20Awanish%20ji,%20I%20want%20to%20setup%20my%20business%20on%20Google%20Maps.",
            isExternal: true,
            icon: "whatsapp",
          },
        ],
      };
    }

    // 2. Ranking / Local 3-Pack / #1 Rank / Search Visibility
    if (
      q.includes("रैंक") ||
      q.includes("rank") ||
      q.includes("नंबर 1") ||
      q.includes("no 1") ||
      q.includes("#1") ||
      q.includes("सर्च") ||
      q.includes("search") ||
      q.includes("top") ||
      q.includes("seo") ||
      q.includes("views") ||
      q.includes("3 pack") ||
      q.includes("upar")
    ) {
      const textHi =
        "📈 **गूगल के लोकल 3-पैक में #1 रैंक करने के 4 सुनहरे नियम:**\n\n1. **सही प्राथमिक केटेगरी:** आपकी दुकान जिस मुख्य सेवा की है, उसके सटीक स्थानीय कीवर्ड्स जोड़ना।\n2. **सच्चे रिव्यू रणनीति:** असली संतुष्ट ग्राहकों से सकारात्मक और विस्तृत रिव्यू प्राप्त करने की तकनीक (हम फर्जी रिव्यू नहीं बेचते)।\n3. **साप्ताहिक अपडेट्स:** नई फोटो और त्योहारों के ऑफर पोस्ट करना।\n4. **NAP संगति:** नाम, पता और फोन नंबर का हर जगह एक समान होना।\n\n🎯 सही अनुकूलन से ग्राहक कॉल्स में 2 से 3 गुना वृद्धि होती है!";
      const textEn =
        "📈 **Dominating The Google Local 3-Pack (#1 Rank):**\n\n1. **Primary Category Optimization:** Matching high-intent local query categories.\n2. **Authentic Review Framework:** Real customer feedback system (zero fake reviews).\n3. **Weekly Photo & Post Updates:** Keeping the Google algorithm engaged with real business activity.\n4. **Consistent NAP Data:** Identical Name, Address, and Phone across the web.\n\n🎯 Proper optimization leads to 2X-3X increase in direct customer inquiries!";
      return {
        id: Date.now().toString(),
        sender: "bot",
        text: lang === "hi" ? textHi : textEn,
        time,
        actions: [
          {
            label: lang === "hi" ? "रैंकिंग ऑडिट रिपोर्ट लें" : "Get Ranking Audit",
            href: "https://wa.me/919415848436?text=Hello%20Awanish%20ji,%20I%20want%20to%20improve%20my%20Google%20ranking.",
            isExternal: true,
            icon: "whatsapp",
          },
        ],
      };
    }

    // 3. Low Calls / More Customers / Leads
    if (
      q.includes("call") ||
      q.includes("कॉल") ||
      q.includes("ग्राहक") ||
      q.includes("customer") ||
      q.includes("lead") ||
      q.includes("leads") ||
      q.includes("footfall") ||
      q.includes("bikri") ||
      q.includes("kam")
    ) {
      const textHi =
        "📞 **दुकान पर ग्राहक और कॉल्स बढ़ाने का रोडमैप:**\n\nयदि आपकी दुकान पर कॉल नहीं आ रही हैं, तो आमतौर पर 3 मुख्य कारण होते हैं:\n• प्रोफाइल में प्राथमिक केटेगरी गलत या अधूरी है\n• दुकान का GPS पिन मुख्य सड़क से दूर गलत गली में लगा है\n• नए रिव्यू और साप्ताहिक फोटो अपडेट नहीं हो रहे हैं\n\nराधे डिजिटल आपकी प्रोफाइल को ऑप्टिमाइज़ करके 14 से 30 दिनों में कॉल्स में ठोस सुधार लाता है!";
      const textEn =
        "📞 **How to Boost Inbound Customer Calls:**\n\nIf you are not receiving daily inquiries, 3 core bottlenecks usually exist:\n• Wrong or missing primary categories\n• Inaccurate doorstep GPS coordinates\n• Lack of recent genuine reviews & active posts\n\nRadhey Digital optimizes your digital presence to generate consistent local inbound calls within 14-30 days!";
      return {
        id: Date.now().toString(),
        sender: "bot",
        text: lang === "hi" ? textHi : textEn,
        time,
        actions: [
          {
            label: lang === "hi" ? "कॉल ग्रोथ प्लान समझें" : "Get Inbound Growth Plan",
            href: "https://wa.me/919415848436?text=Hello%20Awanish%20ji,%20I%20want%20to%20increase%20customer%20calls%20for%20my%20business.",
            isExternal: true,
            icon: "whatsapp",
          },
        ],
      };
    }

    // 4. WhatsApp AI Automation
    if (
      q.includes("whatsapp") ||
      q.includes("whats app") ||
      q.includes("व्हाट्सएप") ||
      q.includes("automation") ||
      q.includes("ऑटोमेशन") ||
      q.includes("bot") ||
      q.includes("बॉट") ||
      q.includes("ai") ||
      q.includes("reply")
    ) {
      const textHi =
        "🤖 **WhatsApp AI ऑटोमेशन कैसे आपके बिज़नेस को बदलता है:**\n\n• **2-सेकंड में रिप्लाई:** रात 11 बजे भी कोई ग्राहक पूछे, उसे तुरंत रेट, कैटलॉग और पता मिल जाता है।\n• **लीड कभी नहीं छूटती:** जब आप दुकान पर व्यस्त हों, बॉट ग्राहक का नाम व जरूरत लिखकर Google Sheets पर सेव कर देता है।\n• **ऑटोमैटिक लोकेशन भेजना:** ग्राहक को एक क्लिक में दुकान का Google Maps नेविगेशन लिंक मिल जाता है।\n\n💡 हर महीने कम से कम 40+ अतिरिक्त ग्राहक केवल तेज रिप्लाई के कारण जुड़ते हैं!";
      const textEn =
        "🤖 **Why WhatsApp AI Automation Is A Game Changer:**\n\n• **Instant 2-Second Responses:** Even at midnight, customers get pricing, photos, and answers.\n• **Zero Missed Inquiries:** Captures buyer details and syncs directly to Google Sheets while you are busy.\n• **1-Click Doorstep Directions:** Sends your verified Google Maps location automatically.\n\n💡 Businesses capture up to 40% more orders simply by responding in under 5 seconds!";
      return {
        id: Date.now().toString(),
        sender: "bot",
        text: lang === "hi" ? textHi : textEn,
        time,
        actions: [
          {
            label: lang === "hi" ? "व्हाट्सएप बॉट डेमो देखें" : "View WhatsApp Demo",
            href: "https://wa.me/919415848436?text=Hello%20Awanish%20ji,%20show%20me%20a%20demo%20of%20WhatsApp%20AI%20Automation.",
            isExternal: true,
            icon: "whatsapp",
          },
        ],
      };
    }

    // 5. Website Development
    if (
      q.includes("website") ||
      q.includes("वेबसाइट") ||
      q.includes("web") ||
      q.includes("site") ||
      q.includes("landing") ||
      q.includes("पेज") ||
      q.includes("portal")
    ) {
      const textHi =
        "🌐 **राधे डिजिटल द्वारा तैयार की गई वेबसाइट्स की विशेषताएं:**\n\n1. **सुपरफास्ट स्पीड (Next.js 14):** 1 सेकंड के अंदर खुलती है, मोबाइल पर मक्खन जैसी स्मूथ।\n2. **सीधा WhatsApp व कॉल इंटीग्रेशन:** ग्राहक एक क्लिक में आपकी दुकान से जुड़ जाता है।\n3. **Google Local SEO रेडी:** सर्च इंजन में प्राथमिकता और पेशेवर साख।\n4. **आधुनिक डिजाइन:** आधुनिक विजुअल्स और पारदर्शी ब्रांडिंग।\n\n💻 केवल दिखावे की नहीं, बल्कि व्यापार और आर्डर लाने वाली वेबसाइट!";
      const textEn =
        "🌐 **Why Businesses Choose Radhey Digital Websites:**\n\n1. **Sub-Second Speed:** Built on Next.js 14 for instant loading on Indian mobile networks.\n2. **1-Tap Call & WhatsApp CTAs:** Frictionless buyer conversion paths.\n3. **Local SEO Architecture:** Semantic schema tags for Google indexing.\n4. **Premium Visual Polish:** Modern typography, dark mode, and trust badges.\n\n💻 We don't just build pages; we build high-converting digital storefronts!";
      return {
        id: Date.now().toString(),
        sender: "bot",
        text: lang === "hi" ? textHi : textEn,
        time,
        actions: [
          {
            label: lang === "hi" ? "वेबसाइट के लिए बात करें" : "Discuss Website Plan",
            href: "https://wa.me/919415848436?text=Hello%20Awanish%20ji,%20I%20want%20to%20build%20a%20website%20for%20my%20business.",
            isExternal: true,
            icon: "whatsapp",
          },
        ],
      };
    }

    // 6. Suspended Profile / Video Verification / OTP Issues
    if (
      q.includes("suspend") ||
      q.includes("सस्पेंड") ||
      q.includes("verify") ||
      q.includes("verification") ||
      q.includes("वेरिफिकेशन") ||
      q.includes("otp") ||
      q.includes("video") ||
      q.includes("disabled") ||
      q.includes("appeal") ||
      q.includes("band")
    ) {
      const textHi =
        "⚠️ **Google Business Profile सस्पेंशन या वेरिफिकेशन समस्या:**\n\nगूगल अक्सर गलत नाम, भ्रामक केटेगरी या पते में विसंगति के कारण प्रोफाइल सस्पेंड कर देता है:\n\n• **हम क्या करते हैं:** गूगल की गाइडलाइन्स के तहत प्रोफाइल का तकनीकी सुधार और अपील दस्तावेज तैयार करना।\n• **वीडियो वेरिफिकेशन सहायता:** वास्तविक दुकान के साइनबोर्ड, स्टॉक और बिलिंग काउंटर का उचित वीडियो सत्यापन कराना।\n• **नीति अनुपालन:** 100% वैध तरीकों से प्रोफाइल की बहाली (Reinstatement)।\n\nफाउंडर अवनीश कुमार से सीधे बात करें और अपनी प्रोफाइल दोबारा सक्रिय कराएं!";
      const textEn =
        "⚠️ **Suspension & Video Verification Recovery:**\n\nGoogle frequently suspends profiles due to address discrepancies or category violations:\n\n• **Policy Alignment:** Audit profile details against Google guidelines prior to appeal.\n• **Video Verification Prep:** Guidance for storefront signage, business licenses, and billing counter proof.\n• **Official Reinstatement:** Clean documentation submission to Google support.\n\nConnect directly with founder Awanish Kumar to reinstate your profile!";
      return {
        id: Date.now().toString(),
        sender: "bot",
        text: lang === "hi" ? textHi : textEn,
        time,
        actions: [
          {
            label: lang === "hi" ? "सस्पेंडेड प्रोफाइल ठीक कराएं" : "Reinstate Suspended Profile",
            href: "https://wa.me/919415848436?text=Hello%20Awanish%20ji,%20my%20Google%20Business%20Profile%20is%20suspended.%20Please%20help.",
            isExternal: true,
            icon: "whatsapp",
          },
        ],
      };
    }

    // 7. Reviews / Rating / 5-Star / Bad Reviews
    if (
      q.includes("review") ||
      q.includes("रिव्यू") ||
      q.includes("rating") ||
      q.includes("रेटिंग") ||
      q.includes("star") ||
      q.includes("स्टार")
    ) {
      const textHi =
        "⭐ **5-स्टार रिव्यू और मजबूत साख बनाने की सही रणनीति:**\n\n• **सच्चे रिव्यू तकनीक:** खुश ग्राहकों से 1-टैप QR कोड या ऑटोमैटिक WhatsApp लिंक के जरिए सीधे रिव्यू लेना।\n• **कीवर्ड युक्त रिव्यू:** जब ग्राहक रिव्यू में आपकी सेवा का नाम लिखता है, तो गूगल सर्च में आपकी दुकान शीर्ष पर आती है।\n• **फर्जी रिव्यू से बचाव:** फर्जी रिव्यू खरीदने से गूगल प्रोफाइल ब्लॉक हो जाती है; हम केवल 100% प्रामाणिक रिव्यू सिस्टम बनाते हैं।\n\nदुकान के लिए कस्टम रिव्यू QR कार्ड बनवाने के लिए संपर्क करें!";
      const textEn =
        "⭐ **Authentic 5-Star Review Acceleration:**\n\n• **1-Tap Direct QR & WhatsApp Link:** Frictionless review submission for happy buyers.\n• **Keyword-Rich Feedback:** Customer reviews with service keywords accelerate Local 3-Pack rank.\n• **Zero Fake Reviews:** Buying fake reviews triggers Google bans; we implement sustainable authentic review capture.\n\nGet a custom review QR framework for your business counter!";
      return {
        id: Date.now().toString(),
        sender: "bot",
        text: lang === "hi" ? textHi : textEn,
        time,
        actions: [
          {
            label: lang === "hi" ? "रिव्यू सिस्टम बनवाएं" : "Setup Review System",
            href: "https://wa.me/919415848436?text=Hello%20Awanish%20ji,%20I%20want%20to%20grow%20authentic%20reviews%20for%20my%20business.",
            isExternal: true,
            icon: "whatsapp",
          },
        ],
      };
    }

    // 8. Pricing / Cost / Charge / Fees / Paisa / Budget
    if (
      q.includes("cost") ||
      q.includes("price") ||
      q.includes("pricing") ||
      q.includes("fees") ||
      q.includes("charge") ||
      q.includes("rate") ||
      q.includes("paisa") ||
      q.includes("paise") ||
      q.includes("kitna") ||
      q.includes("kharcha") ||
      q.includes("खर्चा") ||
      q.includes("फीस") ||
      q.includes("दाम") ||
      q.includes("रुपए") ||
      q.includes("budget") ||
      q.includes("package")
    ) {
      const textHi =
        "💰 **पारदर्शी एवं अनुकूलित कार्य योजनाएं:**\n\nहम किसी एक तय रटे-रटाए पैकेज में विश्वास नहीं रखते, क्योंकि हर दुकान की जरूरत और प्रतिस्पर्धा अलग होती है:\n\n• **शुरुआती बिज़नेस ऑडिट:** 100% निःशुल्क।\n• **प्लान चयन:** आपकी दुकान के आकार, प्रतिस्पर्धा और लक्ष्यों के आधार पर पारदर्शी कार्य योजना बनाई जाती है।\n• **कोई छुपा हुआ शुल्क नहीं:** पूरा काम लिखित समझौते और स्पष्ट चरणों के साथ होता है।\n\nफाउंडर अवनीश कुमार से सीधे बात करके अपनी दुकान के लिए सही प्लान जानें!";
      const textEn =
        "💰 **Transparent & Customized Growth Plans:**\n\nWe do not push rigid, generic packages because every shop and clinic has different goals:\n\n• **Initial Business Audit:** 100% Free.\n• **Tailored Plan:** Scaled according to your local competition, location, and milestones.\n• **Zero Hidden Fees:** Clear milestone-based delivery with founder accountability.\n\nChat directly with founder Awanish Kumar to get an honest estimate!";
      return {
        id: Date.now().toString(),
        sender: "bot",
        text: lang === "hi" ? textHi : textEn,
        time,
        actions: [
          {
            label: lang === "hi" ? "प्लान पर चर्चा करें" : "Discuss Customized Plan",
            href: "https://wa.me/919415848436?text=Hello%20Awanish%20ji,%20I%20want%20to%20discuss%20a%20growth%20plan%20for%20my%20business.",
            isExternal: true,
            icon: "whatsapp",
          },
        ],
      };
    }

    // 9. Founder / Awanish Kumar / Contact
    if (
      q.includes("awanish") ||
      q.includes("अवनीश") ||
      q.includes("founder") ||
      q.includes("owner") ||
      q.includes("malik") ||
      q.includes("contact") ||
      q.includes("phone") ||
      q.includes("कॉल") ||
      q.includes("संपर्क") ||
      q.includes("नंबर") ||
      q.includes("number")
    ) {
      const textHi =
        "👤 **फाउंडर अवनीश कुमार से सीधा संपर्क:**\n\nराधे डिजिटल के संस्थापक अवनीश कुमार (सॉफ्टवेयर डेवलपर एवं ऑटोमेशन इंजीनियर) व्यक्तिगत रूप से हर क्लाइंट के प्रोजेक्ट की देखरेख करते हैं।\n\n📞 **फोन:** +91 94158 48436\n💬 **व्हाट्सएप:** +91 94158 48436\n🌐 **डेवलपर पोर्टफोलियो:** jordan9.netlify.app\n\nसीधे नीचे दिए गए बटन पर टैप करके बात कर सकते हैं!";
      const textEn =
        "👤 **Direct Contact With Founder Awanish Kumar:**\n\nFounder Awanish Kumar (Software Developer & Automation Engineer) directly oversees all client architecture and Google compliance.\n\n📞 **Phone:** +91 94158 48436\n💬 **WhatsApp:** +91 94158 48436\n🌐 **Developer Portfolio:** jordan9.netlify.app\n\nTap below to connect immediately!";
      return {
        id: Date.now().toString(),
        sender: "bot",
        text: lang === "hi" ? textHi : textEn,
        time,
        actions: [
          {
            label: lang === "hi" ? "व्हाट्सएप करें (+91 94158 48436)" : "WhatsApp (+91 94158 48436)",
            href: "https://wa.me/919415848436?text=Hello%20Awanish%20ji,%20I%20want%20to%20connect%20regarding%20Radhey%20Digital.",
            isExternal: true,
            icon: "whatsapp",
          },
          {
            label: lang === "hi" ? "कॉल करें (+91 94158 48436)" : "Call Directly",
            href: "tel:+919415848436",
            icon: "phone",
          },
        ],
      };
    }

    // 10. Audit Request
    if (
      q.includes("audit") ||
      q.includes("ऑडिट") ||
      q.includes("check") ||
      q.includes("जांच") ||
      q.includes("फ्री") ||
      q.includes("free") ||
      q.includes("score")
    ) {
      const textHi =
        "🔍 **फ्री बिज़नेस ऑडिट रिपोर्ट:**\n\nअवनीश कुमार आपकी दुकान का Google Maps प्रोफाइल चेक करके निम्नलिखित बिंदु जांचते हैं:\n• क्या पिन सही द्वार पर है?\n• क्या सर्च में नाम आ रहा है?\n• क्या रिव्यू और फोटो Google नियमों के अनुसार हैं?\n• क्या WhatsApp ऑटो-रिप्लाई सक्रिय है?\n\nअपनी दुकान और शहर का नाम हमें व्हाट्सएप पर भेजें, 12 घंटे में रिपोर्ट पाएं!";
      const textEn =
        "🔍 **Free Business Audit Report:**\n\nFounder Awanish Kumar will examine your Google Business presence across:\n• Doorstep GPS pin accuracy\n• Local 3-pack visibility\n• Photo, category, and review health\n• WhatsApp auto-responder status\n\nSend your business name and city to get your diagnostic report within 12 hours!";
      return {
        id: Date.now().toString(),
        sender: "bot",
        text: lang === "hi" ? textHi : textEn,
        time,
        actions: [
          {
            label: lang === "hi" ? "व्हाट्सएप पर ऑडिट भेजें" : "Request Audit via WhatsApp",
            href: "https://wa.me/919415848436?text=Hello%20Awanish%20ji,%20please%20audit%20my%20business%20profile%20for%20free.",
            isExternal: true,
            icon: "whatsapp",
          },
        ],
      };
    }

    // 11. Location / Cities Covered (Gorakhpur, Lucknow, Varanasi, etc.)
    if (
      q.includes("gorakhpur") ||
      q.includes("lucknow") ||
      q.includes("varanasi") ||
      q.includes("kanpur") ||
      q.includes("ayodhya") ||
      q.includes("up") ||
      q.includes("office") ||
      q.includes("city") ||
      q.includes("shahar")
    ) {
      const textHi =
        "📍 **सेवा क्षेत्र एवं कवरेज:**\n\nराधे डिजिटल मुख्य रूप से उत्तर प्रदेश (गोरखपुर, लखनऊ, वाराणसी, कानपुर, अयोध्या, बस्ती) तथा पूरे भारत के स्थानीय व्यापारियों, डॉक्टरों, रिटेल दुकानों और कोचिंग संस्थानों को सेवा प्रदान करता है।\n\nपूरा कार्य ऑनलाइन, सुरक्षित और त्वरित डिलीवरी के साथ किया जाता है।";
      const textEn =
        "📍 **Service Coverage:**\n\nRadhey Digital actively serves local businesses, clinics, retail shops, and institutes across Uttar Pradesh (Gorakhpur, Lucknow, Varanasi, Kanpur, Ayodhya) and nationwide across India.\n\nAll onboarding, audits, and deployments are executed seamlessly online with founder oversight.";
      return {
        id: Date.now().toString(),
        sender: "bot",
        text: lang === "hi" ? textHi : textEn,
        time,
        actions: [
          {
            label: lang === "hi" ? "अपने शहर के लिए पूछें" : "Inquire for Your City",
            href: `https://wa.me/919415848436?text=${encodeURIComponent(
              `Hello Awanish ji, I want to inquire about local digital growth services in my city.`
            )}`,
            isExternal: true,
            icon: "whatsapp",
          },
        ],
      };
    }

    // Default Fallback
    const fallbackHi =
      "धन्यवाद आपके सवाल के लिए! 🙏\n\nराधे डिजिटल स्थानीय व्यापारियों, दुकानदारों और डॉक्टरों के लिए गूगल मैप्स, लोकल SEO, वेबसाइट और WhatsApp ऑटोमेशन समाधान प्रदान करता है।\n\nआपके विशिष्ट सवाल का सटीक समाधान पाने के लिए सीधे फाउंडर अवनीश कुमार से व्हाट्सएप या फोन पर संपर्क करें:";
    const fallbackEn =
      "Thank you for your question! 🙏\n\nRadhey Digital empowers local business owners, clinics, and shops across Uttar Pradesh and India with verified Google Maps listings, modern websites, and WhatsApp AI automation.\n\nTo discuss your exact requirements, please connect directly with founder Awanish Kumar:";

    return {
      id: Date.now().toString(),
      sender: "bot",
      text: lang === "hi" ? fallbackHi : fallbackEn,
      time,
      actions: [
        {
          label: lang === "hi" ? "व्हाट्सएप पर पूछें (+91 94158 48436)" : "Ask on WhatsApp",
          href: `https://wa.me/919415848436?text=${encodeURIComponent(
            `Hello Awanish ji, I have a query from Radhey Digital assistant: "${userQuery}"`
          )}`,
          isExternal: true,
          icon: "whatsapp",
        },
        {
          label: lang === "hi" ? "सीधा कॉल करें" : "Call Directly",
          href: "tel:+919415848436",
          icon: "phone",
        },
      ],
    };
  };

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: query,
      time: getCurrentTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsTyping(true);

    setTimeout(() => {
      const botReply = generateBotReply(query);
      setIsTyping(false);
      setMessages((prev) => [...prev, botReply]);
    }, 450);
  };

  const handleChipClick = (chipQuery: string) => {
    handleSendMessage(chipQuery);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) return null;

  const currentTopicPills = lang === "hi" ? QUICK_TOPIC_PILLS_HI : QUICK_TOPIC_PILLS_EN;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Radhey AI Assistant"
      className="fixed inset-x-3 bottom-3 sm:inset-auto sm:bottom-6 sm:right-6 z-50 w-auto sm:w-[420px] max-w-[420px] h-[min(620px,calc(100dvh-24px))] rounded-3xl bg-surface-card/98 border border-surface-highlight shadow-2xl backdrop-blur-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200"
    >
      {/* Chat Window Header */}
      <div className="p-3.5 sm:p-4 bg-surface-elevated/95 border-b border-surface-border flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative size-10 rounded-2xl bg-surface-card border border-emerald/40 flex items-center justify-center p-1 shadow-sm shrink-0 overflow-hidden">
            <Image
              src="/brand/logo-symbol.svg"
              alt="Radhey AI"
              width={36}
              height={36}
              className="w-full h-full object-contain"
            />
            <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-emerald border-2 border-surface-elevated" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-text-primary tracking-tight truncate">
                {lang === "hi" ? "राधेश्याम AI सहायक" : "Radhey AI Assistant"}
              </h3>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald/15 text-emerald font-extrabold shrink-0 border border-emerald/25">
                AI 24/7
              </span>
            </div>
            <p className="text-[10px] text-text-muted flex items-center gap-1 truncate">
              <span className="size-1.5 rounded-full bg-emerald animate-pulse shrink-0" />
              <span>{lang === "hi" ? "24/7 सक्रिय • अवनीश कुमार" : "Live Assistant • Awanish Kumar"}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Reset Conversation */}
          <button
            onClick={handleResetChat}
            className="p-1.5 rounded-xl text-text-muted hover:text-text-primary hover:bg-surface-card transition-colors"
            title={lang === "hi" ? "बातचीत रीसेट करें" : "Reset conversation"}
            aria-label="Reset chat"
          >
            <RotateCcw className="size-3.5" />
          </button>

          {/* Language Switch */}
          <button
            onClick={toggleLang}
            className="px-2 py-1 rounded-lg border border-surface-border bg-surface-card hover:border-emerald/40 text-[10px] font-bold text-text-primary transition-colors"
            title="Toggle Language"
          >
            {lang === "hi" ? "EN" : "हिन्दी"}
          </button>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-text-muted hover:text-text-primary hover:bg-surface-card transition-colors"
            aria-label="Close Assistant"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>

      {/* Sticky Quick-Topic Carousel Pills */}
      <div className="px-3 py-2 bg-surface/90 border-b border-surface-border/60 overflow-x-auto no-scrollbar flex items-center gap-1.5 shrink-0">
        {currentTopicPills.map((pill, idx) => (
          <button
            key={idx}
            onClick={() => handleChipClick(pill.query)}
            className="text-[10px] whitespace-nowrap px-2.5 py-1 rounded-full bg-surface-card hover:bg-surface-highlight border border-surface-border hover:border-emerald/40 text-text-muted hover:text-text-primary transition-all active:scale-95 shrink-0"
          >
            {pill.label}
          </button>
        ))}
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"} space-y-2`}
          >
            <div
              className={`max-w-[88%] p-3.5 rounded-2xl text-xs leading-relaxed space-y-2 ${
                msg.sender === "user"
                  ? "bg-emerald text-obsidian font-semibold rounded-tr-none shadow-md"
                  : "bg-surface-elevated border border-surface-border text-text-primary rounded-tl-none shadow-sm"
              }`}
            >
              <FormattedMessageText text={msg.text} />
              <span
                className={`block text-[9px] font-mono ${
                  msg.sender === "user" ? "text-obsidian/70 text-right" : "text-text-dim text-left"
                }`}
              >
                {msg.time}
              </span>
            </div>

            {/* Optional Action Buttons inside bot reply */}
            {msg.actions && msg.actions.length > 0 && (
              <div className="flex flex-wrap gap-1.5 max-w-[88%] pt-1">
                {msg.actions.map((act, i) => (
                  <a
                    key={i}
                    href={act.href}
                    target={act.isExternal ? "_blank" : undefined}
                    rel={act.isExternal ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald/15 hover:bg-emerald hover:text-obsidian text-emerald border border-emerald/30 text-[11px] font-bold transition-all active:scale-95 shadow-sm"
                  >
                    {act.icon === "whatsapp" && <MessageSquare className="size-3 fill-current" />}
                    {act.icon === "phone" && <Phone className="size-3 text-current" />}
                    <span>{act.label}</span>
                    {act.isExternal && <ArrowUpRight className="size-2.5 opacity-70" />}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-center gap-2 p-3 rounded-2xl bg-surface-elevated border border-surface-border text-xs text-text-muted w-fit animate-pulse">
            <Bot className="size-3.5 text-emerald" />
            <span className="text-[11px]">
              {lang === "hi" ? "राधेश्याम AI लिख रहा है..." : "Radhey AI is typing..."}
            </span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Bottom Chat Input Form */}
      <div className="p-3 bg-surface-elevated/95 border-t border-surface-border shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              lang === "hi"
                ? "यहाँ सवाल पूछें (उदा. खर्च, समय, शहर)..."
                : "Ask anything about maps, pricing, automation..."
            }
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-surface-card border border-surface-highlight text-text-primary text-xs focus:outline-none focus:border-emerald placeholder:text-text-dim"
          />
          <button
            type="submit"
            disabled={!inputMessage.trim()}
            aria-label="Send message"
            className="p-2.5 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95 shrink-0"
          >
            <Send className="size-4" />
          </button>
        </form>

        <div className="flex items-center justify-between text-[10px] text-text-dim pt-2 px-1">
          <span className="truncate">
            {lang === "hi" ? "फाउंडर: अवनीश कुमार (+91 94158 48436)" : "Founder: Awanish Kumar (+91 94158 48436)"}
          </span>
          <a
            href="https://wa.me/919415848436"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald hover:underline font-semibold shrink-0 ml-2"
          >
            WhatsApp ↗
          </a>
        </div>
      </div>
    </div>
  );
}
