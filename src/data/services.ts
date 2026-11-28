export interface ServiceItem {
  id: string;
  category: "growth" | "automation" | "technical";
  titleEn: string;
  titleHi: string;
  taglineEn: string;
  taglineHi: string;
  descEn: string;
  descHi: string;
  deliverablesEn: string[];
  deliverablesHi: string[];
  icon: string;
  link: string;
  popular?: boolean;
}

export const servicesData: ServiceItem[] = [
  // CATEGORY A: Business Growth & Local Visibility
  {
    id: "google-business-profile",
    category: "growth",
    titleEn: "Google Business Profile & Map Optimization",
    titleHi: "गूगल बिज़नेस प्रोफाइल एवं मैप्स ऑप्टिमाइजेशन",
    taglineEn: "Get found by local customers when they search nearby",
    taglineHi: "जब ग्राहक आसपास सर्च करें, तो आपकी दुकान सबसे पहले दिखे",
    descEn: "Complete setup, exact GPS pin positioning, category optimization, and verification guidance for shop owners, clinics, and offices.",
    descHi: "दुकानदारों, डॉक्टरों और व्यापारियों के लिए पूरा प्रोफाइल सेटअप, सही GPS पिन, कैटेगरी चयन और आधिकारिक वेरिफिकेशन सहायता।",
    deliverablesEn: [
      "Profile creation or claim assistance",
      "Precise GPS map pin verification guidance",
      "Primary & secondary business categories",
      "Phone, WhatsApp, and operating hours setup",
      "High-resolution photos & product catalogs",
      "Official Google policy compliance audit",
    ],
    deliverablesHi: [
      "प्रोफाइल बनाना या पुरानी प्रोफाइल क्लेम करना",
      "सटीक GPS मैप पिन एवं वेरिफिकेशन में मदद",
      "मुख्य एवं सहायक बिज़नेस कैटेगरी का चुनाव",
      "फोन नंबर, व्हाट्सएप और समय सारिणी सेटअप",
      "दुकान की फोटो और सामान की लिस्टिंग",
      "गूगल के नियमों के तहत सुरक्षित व्यवस्था",
    ],
    icon: "MapPin",
    link: "/services/google-business-profile",
    popular: true,
  },
  {
    id: "business-websites",
    category: "growth",
    titleEn: "High-Converting Business Websites",
    titleHi: "आकर्षक एवं तेज़ बिज़नेस वेबसाइट्स",
    taglineEn: "Fast, mobile-first websites designed to generate calls and leads",
    taglineHi: "मोबाइल-फ्रेंडली वेबसाइट्स जो ग्राहकों से फोन और ऑर्डर लाती हैं",
    descEn: "Modern, ultra-fast web pages built with Next.js, React, and Tailwind CSS. Directly integrated with WhatsApp and call triggers.",
    descHi: "Next.js और React से बनी सुपरफास्ट वेबसाइट्स, जिसमें सीधा व्हाट्सएप और कॉल बटन होता है। 100% मोबाइल रेस्पॉन्सिव।",
    deliverablesEn: [
      "Mobile-first responsive design",
      "WhatsApp & Direct Call click buttons",
      "Lead inquiry capture forms",
      "Fast page load (< 1.5s) on Indian 4G/5G networks",
      "Free SSL security & custom domain mapping",
    ],
    deliverablesHi: [
      "मोबाइल पर सबसे बेहतरीन दिखने वाला डिज़ाइन",
      "डायरेक्ट कॉल और व्हाट्सएप कनेक्ट बटन",
      "ग्राहक इंक्वायरी फॉर्म",
      "भारतीय 4G/5G नेटवर्क पर सुपरफास्ट स्पीड",
      "मुफ्त SSL सुरक्षा और डोमेन लिंकिंग",
    ],
    icon: "Globe",
    link: "/services/website-development",
    popular: true,
  },
  {
    id: "local-seo",
    category: "growth",
    titleEn: "Local SEO & Search Visibility",
    titleHi: "लोकल सर्च SEO ऑप्टिमाइजेशन",
    taglineEn: "Target natural Indian search queries in your city and market",
    taglineHi: "अपने शहर और इलाके में ग्राहकों की स्थानीय सर्च में आगे आएं",
    descEn: "Structured data, local keywords ('shop near me', 'best clinic in city'), and citation alignment across local directories.",
    descHi: "'दुकान नियर मी' और शहर-विशिष्ट खोजों के लिए कीवर्ड रिसर्च, स्ट्रक्चर्ड डेटा और लोकल लिस्टिंग मैनेजमेंट।",
    deliverablesEn: [
      "Hyper-local keyword mapping for your locality",
      "Schema.org LocalBusiness structured data",
      "Name, Address, Phone (NAP) consistency check",
      "Genuine review acquisition guidance templates",
    ],
    deliverablesHi: [
      "आपके इलाके के लिए लोकल कीवर्ड्स का चयन",
      "गूगल सर्च के लिए आधुनिक स्ट्रक्चर्ड डेटा",
      "नाम, पता और फोन नंबर का सही मिलान",
      "ग्राहकों से रिव्यू पाने के सरल तरीके",
    ],
    icon: "Search",
    link: "/local-seo",
  },
  {
    id: "ecommerce-catalog",
    category: "growth",
    titleEn: "E-Commerce & Digital Catalogs",
    titleHi: "ऑनलाइन स्टोर व डिजिटल कैटलॉग",
    taglineEn: "Showcase your inventory on Shopify, WordPress, or custom web",
    taglineHi: "अपने सामान की डिजिटल सूची बनाएं और ऑनलाइन ऑर्डर लें",
    descEn: "Simple online ordering systems for retail stores, clothing boutiques, sweet shops, and product vendors.",
    descHi: "किराना, कपड़ों की दुकान, मिष्ठान भंडार और अन्य व्यापारियों के लिए आसान ऑनलाइन कैटलॉग और ऑर्डर प्रणाली।",
    deliverablesEn: [
      "Product showcase with detailed photos and specifications",
      "Direct WhatsApp order checkout",
      "UPI payment QR integration",
      "Inventory categorization and search",
    ],
    deliverablesHi: [
      "आकर्षक फोटो और विवरण के साथ सामान की सूची",
      "सीधा व्हाट्सएप पर ऑर्डर प्राप्त करने की सुविधा",
      "UPI पेमेंट QR कोड इंटीग्रेशन",
      "सामान का आसान वर्गीकरण",
    ],
    icon: "ShoppingBag",
    link: "/services/website-development",
  },

  // CATEGORY B: AI & Automation
  {
    id: "whatsapp-automation",
    category: "automation",
    titleEn: "WhatsApp Business Automation",
    titleHi: "व्हाट्सएप बिज़नेस ऑटोमेशन",
    taglineEn: "Never miss a customer inquiry, even after store closing hours",
    taglineHi: "दुकान बंद होने के बाद भी ग्राहक का संदेश नहीं छूटेगा",
    descEn: "Automated instant greetings, product catalog links, FAQ answers, and appointment booking bots built on WhatsApp.",
    descHi: "तुरंत जवाब देने वाले ऑटो-रिप्लाई, कैटलॉग लिंक्स, बार-बार पूछे जाने वाले सवालों के उत्तर और अपॉइंटमेंट बॉट्स।",
    deliverablesEn: [
      "Instant welcome message with business hours",
      "Keyword-based automatic replies (Catalog, Location, Services)",
      "Interactive menu buttons and service choices",
      "Pre-filled WhatsApp click-to-chat links for website & ads",
    ],
    deliverablesHi: [
      "दुकान के समय के अनुसार स्वागत संदेश",
      "कीवर्ड्स पर आधारित ऑटो रिप्लाई (कैटलॉग, लोकेशन, सेवाएं)",
      "बटन वाले इंटरैक्टिव मेन्यू",
      "वेबसाइट और पर्चों के लिए व्हाट्सएप लिंक्स",
    ],
    icon: "MessageSquare",
    link: "/services/whatsapp-automation",
    popular: true,
  },
  {
    id: "ai-chatbots",
    category: "automation",
    titleEn: "AI Chatbots & Intelligent Agents",
    titleHi: "AI चैटबॉट्स एवं स्मार्ट असिस्टेंट",
    taglineEn: "Answer questions about your products and services 24/7",
    taglineHi: "आपके बिज़नेस से जुड़े हर सवाल का 24 घंटे सही जवाब",
    descEn: "Smart conversational chatbots trained strictly on your business data to handle inquiries, bookings, and customer support.",
    descHi: "आपकी दुकान या संस्था की जानकारी पर प्रशिक्षित स्मार्ट बॉट जो ग्राहकों के सवालों का सटीक उत्तर देते हैं।",
    deliverablesEn: [
      "Website embedded interactive chatbot",
      "Trained on your actual product list and FAQs",
      "Multi-lingual conversation (Hindi + English)",
      "Human handover alert via SMS or WhatsApp",
    ],
    deliverablesHi: [
      "वेबसाइट पर चलने वाला आकर्षक चैटबॉट",
      "आपकी दुकान के सामान और रेट की सही जानकारी",
      "हिंदी और इंग्लिश दोनों में बातचीत की क्षमता",
      "जरूरत पड़ने पर आपको तुरंत अलर्ट",
    ],
    icon: "Bot",
    link: "/services/whatsapp-automation",
  },
  {
    id: "workflow-automation",
    category: "automation",
    titleEn: "Workflow Automation (n8n / Zapier)",
    titleHi: "वर्कफ़्लो ऑटोमेशन (n8n / Zapier)",
    taglineEn: "Connect your forms, Google Sheets, and messaging automatically",
    taglineHi: "फॉर्म, एक्सेल शीट और मैसेजेस को ऑटोमैटिक जोड़ें",
    descEn: "Eliminate repetitive manual data entry. Customer leads automatically sync into Google Sheets and trigger notifications.",
    descHi: "हाथ से डेटा लिखने का झंझट खत्म। ग्राहक की जानकारी अपने आप Google Sheets में दर्ज होगी और आपको मैसेज मिलेगा।",
    deliverablesEn: [
      "Form submission to Google Sheet synchronization",
      "Instant WhatsApp/SMS notification on new inquiry",
      "Custom scheduled reports and data backups",
    ],
    deliverablesHi: [
      "फॉर्म भरते ही गूगल शीट में नाम दर्ज होना",
      "नया ग्राहक आते ही आपके फोन पर तुरंत अलर्ट",
      "ऑटोमैटिक बैकअप और रिपोर्टिंग",
    ],
    icon: "Cpu",
    link: "/services/whatsapp-automation",
  },

  // CATEGORY C: Technical & Data Services
  {
    id: "data-services",
    category: "technical",
    titleEn: "Data Cleaning & PDF to Excel Conversion",
    titleHi: "डेटा क्लीनिंग एवं PDF से Excel कन्वर्ज़न",
    taglineEn: "Turn messy paper records, catalogs, and PDFs into clean spreadsheets",
    taglineHi: "उलझे हुए कागजी रिकॉर्ड्स, पर्चियों और PDF को साफ-सुथरी एक्सेल शीट में बदलें",
    descEn: "Accurate conversion and restructuring of unstructured business documents, invoices, client records, and inventory lists.",
    descHi: "ग्राहकों के रिकॉर्ड, स्टॉक लिस्ट और पुराने दस्तावेजों को सटीक डिजिटल एक्सेल फॉर्मेट में तैयार करना।",
    deliverablesEn: [
      "PDF to Excel / CSV tabular conversion",
      "Duplicate record removal and normalization",
      "Column formatting for accounting systems",
      "Confidential handling of sensitive business data",
    ],
    deliverablesHi: [
      "PDF से एक्सेल/CSV में 100% सही कन्वर्ज़न",
      "डुप्लीकेट एंट्रीज को हटाना और सफाई",
      "अकाउंटिंग सॉफ्टवेयर के अनुसार फॉर्मेटिंग",
      "आपके डेटा की पूर्ण गोपनीयता की गारंटी",
    ],
    icon: "FileSpreadsheet",
    link: "/services",
  },
  {
    id: "speed-accessibility-audit",
    category: "technical",
    titleEn: "Website Speed & Accessibility Audit",
    titleHi: "वेबसाइट स्पीड एवं तकनीकी ऑडिट",
    taglineEn: "Fix slow load times and responsive defects on existing sites",
    taglineHi: "धीमी चलने वाली पुरानी वेबसाइट्स को तेज और दुरुस्त बनाएं",
    descEn: "Comprehensive inspection of existing websites to reduce bounce rates, boost mobile speed, and ensure WCAG 2.2 accessibility.",
    descHi: "पुरानी वेबसाइट्स की कमियों को दूर करना ताकि वे मोबाइल पर बिना रुके तुरंत खुलें और ग्राहक वापस न जाएं।",
    deliverablesEn: [
      "Core Web Vitals analysis (LCP, INP, CLS)",
      "Mobile screen responsiveness fixes (360px to 1920px)",
      "Image compression and WebP conversion",
      "Detailed fix report with transparent advice",
    ],
    deliverablesHi: [
      "वेबसाइट लोडिंग स्पीड का पूरा विश्लेषण",
      "मोबाइल स्क्रीन पर टूटने वाले डिज़ाइन्स की मरम्मत",
      "फोटो का साइज़ कम कर स्पीड बढ़ाना",
      "सुलभ और ईमानदार सुधार रिपोर्ट",
    ],
    icon: "Gauge",
    link: "/services",
  },
];
