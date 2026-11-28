"use client";

import React, { useState, useRef, useEffect } from "react";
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
  Minimize2,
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

const QUICK_CHIPS_HI = [
  "📍 Google Maps पर दुकान कैसे जोड़ें?",
  "📈 गूगल सर्च में #1 रैंक कैसे करें?",
  "🤖 WhatsApp AI ऑटोमेशन कैसे काम करता है?",
  "🌐 वेबसाइट बनवाने के क्या फायदे हैं?",
  "🔍 फ्री बिज़नेस ऑडिट चेक करें",
  "📞 फाउंडर अवनीश कुमार से बात करें",
];

const QUICK_CHIPS_EN = [
  "📍 How to list my shop on Google Maps?",
  "📈 How to rank in Google Local 3-Pack?",
  "🤖 How does WhatsApp AI automation work?",
  "🌐 Why do I need a business website?",
  "🔍 Claim free business audit",
  "📞 Talk with founder Awanish Kumar",
];

export interface RadheyAiModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RadheyAiModal({ isOpen, onClose }: RadheyAiModalProps) {
  const { lang, toggleLang } = useLanguage();
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  // Initialize greeting on mount or language switch
  useEffect(() => {
    const greetingHi =
      "नमस्ते! 🙏 मैं **राधेश्याम AI**, Radhey Digital का वर्चुअल बिजनेस सहायक हूँ।\n\nमैं आपकी दुकान या क्लिनिक को Google Maps पर शीर्ष स्थान पर लाने, 24/7 WhatsApp AI ऑटोमेशन और सुपरफास्ट वेबसाइट में मदद कर सकता हूँ।\n\nआप नीचे दिए गए विकल्पों में से चुन सकते हैं या अपना कोई भी सवाल यहाँ लिख सकते हैं!";

    const greetingEn =
      "Hello! 🙏 I am **Radhey AI**, your virtual business assistant at Radhey Digital.\n\nI can help your local shop, clinic, or enterprise dominate Google Maps, deploy 24/7 WhatsApp AI automation, and build high-converting websites.\n\nFeel free to tap any topic below or ask your own questions!";

    setMessages([
      {
        id: "initial-greeting",
        sender: "bot",
        text: lang === "hi" ? greetingHi : greetingEn,
        time: getCurrentTime(),
        chips: lang === "hi" ? QUICK_CHIPS_HI : QUICK_CHIPS_EN,
        actions: [
          {
            label: lang === "hi" ? "व्हाट्सएप पर सीधी बात" : "Chat on WhatsApp",
            href: "https://wa.me/919415848436?text=Hello%20Radhey%20Digital,%20I%20need%20assistance.",
            isExternal: true,
            icon: "whatsapp",
          },
          {
            label: lang === "hi" ? "कॉल: +91 94158 48436" : "Call: +91 94158 48436",
            href: "tel:+919415848436",
            icon: "phone",
          },
        ],
      },
    ]);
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

  const generateBotReply = (userQuery: string): ChatMessage => {
    const q = userQuery.toLowerCase();
    const time = getCurrentTime();

    // 1. Google Maps / Add Listing / Doorstep Pin
    if (
      q.includes("maps") ||
      q.includes("मैप") ||
      q.includes("दुकान") ||
      q.includes("pin") ||
      q.includes("list") ||
      q.includes("जोड़ें") ||
      q.includes("लोकेशन") ||
      q.includes("location")
    ) {
      const textHi =
        "📍 **Google Maps पर दुकान लाने की सही प्रक्रिया:**\n\n1. **सटीक GPS द्वार पिन:** ग्राहक सीधे आपकी दुकान के सामने पहुंचे, किसी गलत गली में नहीं।\n2. **आधिकारिक सत्यापन (Verification):** Google Business Profile की नीतियों के तहत सही दस्तावेज व तकनीकी सहायता।\n3. **साइनबोर्ड व स्टोर फोटो:** बाहरी बोर्ड और इंटीरियर की हाई-रेजोल्यूशन तस्वीरें।\n4. **1-टैप कॉल बटन:** ताकि ग्राहक सीधे आपको कॉल कर सकें।\n\n⚡ शुरुआती जांच और परामर्श बिल्कुल फ्री है!";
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

    // 2. Ranking / Local 3-Pack / #1 Rank
    if (
      q.includes("रैंक") ||
      q.includes("rank") ||
      q.includes("नंबर 1") ||
      q.includes("#1") ||
      q.includes("सर्च") ||
      q.includes("top") ||
      q.includes("seo") ||
      q.includes("views")
    ) {
      const textHi =
        "📈 **गूगल के लोकल 3-पैक में रैंक करने के 4 सुनहरे नियम:**\n\n1. **सही केटेगरी चयन:** आपकी दुकान जिस मुख्य सेवा की है, उसके सटीक स्थानीय कीवर्ड्स जोड़ना।\n2. **सच्चे रिव्यू रणनीति:** असली ग्राहकों से सकारात्मक और विस्तृत रिव्यू प्राप्त करने की तकनीक (हम फर्जी रिव्यू नहीं बेचते)।\n3. **साप्ताहिक अपडेट्स:** नई फोटो और त्योहारों के ऑफर पोस्ट करना।\n4. **NAP संगति:** नाम, पता और फोन नंबर का हर जगह एक समान होना।\n\n🎯 सही अनुकूलन से ग्राहक कॉल्स में 2 से 3 गुना वृद्धि होती है!";
      const textEn =
        "📈 **Dominating The Google Local 3-Pack:**\n\n1. **Primary Category Optimization:** Matching high-intent local query categories.\n2. **Authentic Review Framework:** Real customer feedback system (zero fake reviews).\n3. **Weekly Photo & Post Updates:** Keeping the Google algorithm engaged with real business activity.\n4. **Consistent NAP Data:** Identical Name, Address, and Phone across the web.\n\n🎯 Proper optimization leads to 2X-3X increase in direct customer inquiries!";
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

    // 3. WhatsApp AI Automation
    if (
      q.includes("whatsapp") ||
      q.includes("व्हाट्सएप") ||
      q.includes("automation") ||
      q.includes("ऑटोमेशन") ||
      q.includes("bot") ||
      q.includes("बॉट") ||
      q.includes("ai")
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

    // 4. Website Development
    if (
      q.includes("website") ||
      q.includes("वेबसाइट") ||
      q.includes("web") ||
      q.includes("app") ||
      q.includes("landing") ||
      q.includes("पेज")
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

    // 5. Pricing / Cost / Kharcha / Fee
    if (
      q.includes("cost") ||
      q.includes("price") ||
      q.includes("pricing") ||
      q.includes("fees") ||
      q.includes("खर्चा") ||
      q.includes("फीस") ||
      q.includes("दाम") ||
      q.includes("रुपए") ||
      q.includes("budget")
    ) {
      const textHi =
        "💰 **पारदर्शी एवं अनुकूलित कार्य योजनाएं:**\n\nहम किसी एक तय रटे-रटाए पैकेज में विश्वास नहीं रखते, क्योंकि हर दुकान की जरूरत अलग होती है:\n\n• **शुरुआती बिज़नेस ऑडिट:** 100% निःशुल्क।\n• **प्लान चयन:** आपकी दुकान के आकार, प्रतिस्पर्धा और लक्ष्यों के आधार पर पारदर्शी कार्य योजना बनाई जाती है।\n• **कोई छुपा हुआ शुल्क नहीं:** पूरा काम लिखित समझौते और स्पष्ट चरणों के साथ होता है।\n\nफाउंडर अवनीश कुमार से सीधे बात करके अपनी दुकान के लिए सही प्लान जानें!";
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

    // 6. Founder / Awanish Kumar / Contact
    if (
      q.includes("awanish") ||
      q.includes("अवनीश") ||
      q.includes("founder") ||
      q.includes("contact") ||
      q.includes("phone") ||
      q.includes("कॉल") ||
      q.includes("संपर्क") ||
      q.includes("नंबर")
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

    // 7. Audit Request
    if (
      q.includes("audit") ||
      q.includes("ऑडिट") ||
      q.includes("check") ||
      q.includes("जांच") ||
      q.includes("फ्री") ||
      q.includes("free")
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

    // Default Fallback
    const fallbackHi =
      "धन्यवाद आपके सवाल के लिए! 🙏\n\nराधे डिजिटल उत्तर प्रदेश (गोरखपुर, लखनऊ, वाराणसी, कानपुर) और सम्पूर्ण भारत के दुकानदारों व व्यापारियों के लिए गूगल मैप्स, लोकल SEO, वेबसाइट और WhatsApp ऑटोमेशन समाधान प्रदान करता है।\n\nइस बारे में विस्तार से जानने के लिए कृपया सीधे फाउंडर अवनीश कुमार से व्हाट्सएप या फोन पर संपर्क करें:";
    const fallbackEn =
      "Thank you for your question! 🙏\n\nRadhey Digital empowers local business owners, clinics, and shops across Uttar Pradesh and India with verified Google Maps listings, modern websites, and WhatsApp AI automation.\n\nTo discuss your exact requirements, please connect directly with founder Awanish Kumar:";

    return {
      id: Date.now().toString(),
      sender: "bot",
      text: lang === "hi" ? fallbackHi : fallbackEn,
      time,
      chips: lang === "hi" ? QUICK_CHIPS_HI.slice(0, 3) : QUICK_CHIPS_EN.slice(0, 3),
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
    }, 500);
  };

  const handleChipClick = (chipText: string) => {
    handleSendMessage(chipText);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Radhey AI Assistant"
      className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-50 w-[calc(100vw-32px)] sm:w-[420px] max-w-[420px] h-[580px] max-h-[calc(100vh-110px)] rounded-3xl bg-surface-card/98 border border-surface-highlight shadow-2xl backdrop-blur-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200"
    >
      {/* Chat Window Header */}
      <div className="p-4 bg-surface-elevated/90 border-b border-surface-border flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="relative size-10 rounded-2xl bg-emerald/20 border border-emerald/40 flex items-center justify-center text-emerald shadow-inner">
            <Bot className="size-5" />
            <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-emerald border-2 border-surface-elevated" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-text-primary tracking-tight">
                {lang === "hi" ? "राधेश्याम AI सहायक" : "Radhey AI Assistant"}
              </h3>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald/20 text-emerald font-bold">
                RD
              </span>
            </div>
            <p className="text-[10px] text-text-muted flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-emerald animate-pulse" />
              <span>{lang === "hi" ? "24/7 ऑनलाइन • अवनीश कुमार" : "Live Assistant • Awanish Kumar"}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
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

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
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
              <p className="whitespace-pre-line">{msg.text}</p>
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
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald/15 hover:bg-emerald hover:text-obsidian text-emerald border border-emerald/30 text-[11px] font-bold transition-all active:scale-95"
                  >
                    {act.icon === "whatsapp" && <MessageSquare className="size-3 fill-current" />}
                    {act.icon === "phone" && <Phone className="size-3 text-current" />}
                    <span>{act.label}</span>
                    {act.isExternal && <ArrowUpRight className="size-2.5 opacity-70" />}
                  </a>
                ))}
              </div>
            )}

            {/* Optional Chips / Quick Prompts */}
            {msg.chips && msg.chips.length > 0 && (
              <div className="flex flex-wrap gap-1.5 max-w-[95%] pt-1">
                {msg.chips.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleChipClick(chip)}
                    className="text-[11px] px-2.5 py-1 rounded-xl bg-surface-card hover:bg-surface-highlight border border-surface-border hover:border-emerald/40 text-text-muted hover:text-text-primary transition-all text-left flex items-center gap-1 active:scale-95"
                  >
                    <span>{chip}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-center gap-1.5 p-3 rounded-2xl bg-surface-elevated border border-surface-border text-xs text-text-muted w-fit animate-pulse">
            <Bot className="size-3.5 text-emerald" />
            <span className="text-[11px]">{lang === "hi" ? "राधेश्याम AI लिख रहा है..." : "Radhey AI is typing..."}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Bottom Chat Input Form */}
      <div className="p-3 bg-surface-elevated/90 border-t border-surface-border shrink-0">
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
            className="p-2.5 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
          >
            <Send className="size-4" />
          </button>
        </form>

        <div className="flex items-center justify-between text-[10px] text-text-dim pt-2 px-1">
          <span>{lang === "hi" ? "फाउंडर: अवनीश कुमार (+91 94158 48436)" : "Founder: Awanish Kumar (+91 94158 48436)"}</span>
          <a
            href="https://wa.me/919415848436"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald hover:underline font-semibold"
          >
            WhatsApp ↗
          </a>
        </div>
      </div>
    </div>
  );
}
