export interface FaqItem {
  id: string;
  questionEn: string;
  questionHi: string;
  answerEn: string;
  answerHi: string;
  category: "gbp" | "general" | "pricing";
}

export const faqData: FaqItem[] = [
  {
    id: "gst-mandatory",
    category: "gbp",
    questionEn: "Is a GST certificate mandatory to create a Google Business Profile?",
    questionHi: "क्या गूगल पर अपनी दुकान या बिज़नेस जोड़ने के लिए GST नंबर होना ज़रूरी है?",
    answerEn: "No, a GST registration is NOT mandatory for most local businesses. You can list your business on Google Maps using valid local identity proof, electricity bill, shop signboard photo, or municipal trade license. GST is only required if you run a taxable registered company.",
    answerHi: "जी नहीं, गूगल मैप्स पर अपनी दुकान जोड़ने के लिए GST होना अनिवार्य नहीं है। आप अपनी दुकान के साइनबोर्ड, बिजली बिल, म्यूनिसिपल रसीद या वैध व्यापारिक प्रमाण के आधार पर भी गूगल प्रोफाइल बना सकते हैं।",
  },
  {
    id: "verification-guarantee",
    category: "gbp",
    questionEn: "Can Radhey Digital guarantee instant Google verification or #1 ranking?",
    questionHi: "क्या आप तुरंत वेरिफिकेशन या गूगल पर नंबर 1 रैंक की गारंटी देते हैं?",
    answerEn: "We strictly do NOT give false ranking guarantees, and any agency that does is misleading you. Google retains full control over search algorithms and profile verification. What we guarantee is 100% technical accuracy, official policy compliance, precise GPS mapping, and expert guidance to give your business the best legitimate advantage.",
    answerHi: "हम कोई झूठी गारंटी नहीं देते और ऐसा दावा करने वालों से सावधान रहना चाहिए। गूगल की रैंकिंग और वेरिफिकेशन पूरी तरह गूगल के नियमों के अधीन है। हम यह गारंटी देते हैं कि आपकी प्रोफाइल तकनीकी रूप से 100% सही, गूगल गाइडलाइंस के अनुकूल और सटीक GPS लोकेशन पर बनेगी।",
  },
  {
    id: "documents-required",
    category: "gbp",
    questionEn: "What information and documents are needed to get started?",
    questionHi: "काम शुरू करने के लिए क्या-क्या जानकारी और कागजात देने होंगे?",
    answerEn: "You only need: 1) Official business name, 2) Exact address with nearby landmark, 3) Working contact phone number, 4) High-quality photos of your shop exterior (showing signboard), interior, and products, and 5) Official operating hours.",
    answerHi: "आपको केवल बुनियादी जानकारी देनी होती है: 1) दुकान/बिज़नेस का नाम, 2) पूरा पता और लैंडमार्क, 3) फोन/व्हाट्सएप नंबर, 4) दुकान के बाहर का बोर्ड लगा हुआ फोटो, अंदर का फोटो, और 5) दुकान खुलने व बंद होने का समय।",
  },
  {
    id: "existing-profile-fix",
    category: "gbp",
    questionEn: "My business is already on Google Maps, but with wrong location or phone number. Can you fix it?",
    questionHi: "मेरी दुकान पहले से गूगल मैप्स पर है लेकिन लोकेशन या फोन नंबर गलत है। क्या यह ठीक हो सकता है?",
    answerEn: "Yes! We specialize in optimizing and correcting existing profiles. We claim ownership, update inaccurate GPS coordinates, fix phone numbers, add missing categories, and remove duplicate pin clutter.",
    answerHi: "हाँ, बिल्कुल! हम पुरानी और गलत प्रोफाइल को सही करने में माहिर हैं। हम प्रोफाइल का मालिकाना हक क्लेम करते हैं, गलत पिन को सही दुकान पर शिफ्ट करते हैं और सही फोन नंबर अपडेट करते हैं।",
  },
  {
    id: "timeline",
    category: "general",
    questionEn: "How long does the setup process take?",
    questionHi: "पूरा सेटअप होने में कितना समय लगता है?",
    answerEn: "Our technical configuration is completed within 24 to 48 hours. Official Google verification time depends on Google's chosen method (video verification, instant SMS, or mail pin), usually taking 1 to 5 business days.",
    answerHi: "हमारा तकनीकी सेटअप 24 से 48 घंटे में पूरा हो जाता है। इसके बाद गूगल द्वारा वेरिफिकेशन में 1 से 5 दिन का समय लग सकता है, जो गूगल की प्रक्रिया पर निर्भर करता है।",
  },
  {
    id: "work-process-faq",
    category: "general",
    questionEn: "How do we get started with Radhey Digital?",
    questionHi: "राधे डिजिटल के साथ काम कैसे शुरू होता है?",
    answerEn: "Getting started is simple: reach out via WhatsApp or call us. We conduct a free initial audit of your current Google presence, discuss your business goals, and implement your setup within 24-48 hours.",
    answerHi: "शुरुआत करना बहुत आसान है: व्हाट्सएप या फोन द्वारा संपर्क करें। हम आपकी मौजूदा स्थिति का निःशुल्क ऑडिट करते हैं, आपकी ज़रूरत समझते हैं, और 24-48 घंटों के भीतर आपका सेटअप तैयार कर देते हैं।",
  },
  {
    id: "starter-vs-growth",
    category: "general",
    questionEn: "What is the difference between the Starter and Full Growth plans?",
    questionHi: "स्टार्टर और फुल ग्रोथ प्लान में क्या अंतर है?",
    answerEn: "The Starter Setup covers foundational listing creation, category selection, and doorstep GPS pin setup. The Full Growth Setup includes everything plus complete products/services catalog creation, branding photo optimization, local SEO keyword mapping, printable QR code asset, and 30-day priority support.",
    answerHi: "स्टार्टर प्लान बुनियादी प्रोफाइल, सही GPS लोकेशन और कैटेगरी सेटअप के लिए है। फुल ग्रोथ प्लान इसमें सामान की पूरी सूची, फोटो ऑप्टिमाइजेशन, लोकल SEO कीवर्ड्स, दुकान के लिए प्रिंटेबल QR कोड और 30 दिन का प्राथमिक सपोर्ट भी जोड़ता है।",
  },
  {
    id: "website-need",
    category: "general",
    questionEn: "Do I need a website if I already have a Google Business Profile?",
    questionHi: "अगर मेरी गूगल प्रोफाइल बन गई, तो क्या मुझे वेबसाइट की भी ज़रूरत है?",
    answerEn: "A Google Profile gets you discovered on local maps. A business website gives you complete control over your brand, displays your full catalog and services, takes online inquiries, and allows automated WhatsApp ordering without depending on third-party platforms.",
    answerHi: "गूगल प्रोफाइल से लोग आपको मैप्स पर ढूंढते हैं। लेकिन वेबसाइट आपकी अपनी डिजिटल दुकान होती है, जहाँ आप अपने पूरे उत्पाद और सेवाएं दिखा सकते हैं और बिना किसी कमीशन के सीधे ऑर्डर या इंक्वायरी ले सकते हैं।",
  },
];
