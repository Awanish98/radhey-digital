export interface PortfolioItem {
  id: string;
  category: "Retail" | "Healthcare" | "Education" | "Food & Dining";
  titleEn: string;
  titleHi: string;
  clientTypeEn: string;
  clientTypeHi: string;
  locationEn: string;
  locationHi: string;
  highlightStat: string;
  challengeEn: string;
  challengeHi: string;
  solutionEn: string;
  solutionHi: string;
  resultsEn: string[];
  resultsHi: string[];
  tags: string[];
}

export const portfolioData: PortfolioItem[] = [
  {
    id: "kalyan-sweets",
    category: "Food & Dining",
    titleEn: "Kalyan Sweets & Bakers Local Map & Menu Portal",
    titleHi: "कल्याण स्वीट्स एवं बेकर्स — गूगल मैप्स व डिजिटल मेन्यू",
    clientTypeEn: "Traditional Sweets & Bakery Shop (Local Retail)",
    clientTypeHi: "पारंपरिक मिष्ठान एवं बेकरी भंडार (स्थानीय दुकान)",
    locationEn: "Gorakhpur, Uttar Pradesh",
    locationHi: "गोरखपुर, उत्तर प्रदेश",
    highlightStat: "+40% Festive WhatsApp Orders",
    challengeEn: "Customers couldn't find the shop location accurately on Google Maps (pin was 300m off), and festival gift box inquiries were overwhelming phone lines.",
    challengeHi: "गूगल मैप्स पर दुकान की लोकेशन 300 मीटर दूर दिखती थी और त्योहारों पर मिठाई के रेट पूछने वाले ग्राहकों के फोन संभालना मुश्किल था।",
    solutionEn: "Corrected GPS pin placement, updated official opening hours, uploaded high-resolution sweet box catalogs, and implemented WhatsApp direct order links.",
    solutionHi: "दुकान के सही स्थान पर GPS पिन लगाया, 25+ लोकप्रिय मिठाइयों का फोटो कैटलॉग बनाया और सीधा व्हाट्सएप पर ऑर्डर करने का बटन दिया।",
    resultsEn: [
      "Accurate doorstep navigation on Google Maps",
      "Over 40% festival orders routed smoothly via WhatsApp",
      "Zero customer confusion regarding working hours",
    ],
    resultsHi: [
      "ग्राहक बिना भटके सीधे दुकान तक पहुंचने लगे",
      "त्योहारों में 40% ऑर्डर सीधे व्हाट्सएप से आए",
      "दुकान खुलने और बंद होने का समय हमेशा अपडेट",
    ],
    tags: ["Google Maps", "Local Catalog", "WhatsApp Integration"],
  },
  {
    id: "apex-health-clinic",
    category: "Healthcare",
    titleEn: "Apex Dental & Healthcare Clinic Local Discovery",
    titleHi: "एपेक्स डेंटल एवं हेल्थकेयर क्लिनिक — स्थानीय उपस्थिति",
    clientTypeEn: "Multi-Specialty Dental Clinic",
    clientTypeHi: "डेंटल एवं हेल्थकेयर क्लिनिक",
    locationEn: "Lucknow, Uttar Pradesh",
    locationHi: "लखनऊ, उत्तर प्रदेश",
    highlightStat: "Verified in 3 Days • 15+ Calls/Week",
    challengeEn: "Newly established clinic had no digital footprint. Patients searching for dental care in the area could only find older distant clinics.",
    challengeHi: "नया क्लिनिक होने के कारण इलाके के लोग इसका नाम नहीं जानते थे और दूर के क्लिनिक में चले जाते थे।",
    solutionEn: "Full Google Business Profile setup under Dental Clinic & Orthodontist categories, doctor profile introduction, clinic hygiene photos, and consultation booking button.",
    solutionHi: "डेंटल क्लिनिक कैटेगरी में पूरी प्रोफाइल तैयार की गई, डॉक्टर का परिचय, क्लिनिक की साफ-सुथरी तस्वीरें और अपॉइंटमेंट का लिंक लगाया गया।",
    resultsEn: [
      "Verified Google Business presence within 3 days",
      "Direct phone calls from patients within 5km radius",
      "Transparent clinic timings and emergency service tags",
    ],
    resultsHi: [
      "3 दिनों के भीतर गूगल पर अधिकृत उपस्थिति",
      "5 किमी के दायरे से मरीजों के सीधे कॉल शुरू",
      "इमरजेंसी सेवा और क्लिनिक समय की स्पष्ट जानकारी",
    ],
    tags: ["Healthcare", "Google Maps Verification", "Patient Inquiries"],
  },
  {
    id: "drona-academy",
    category: "Education",
    titleEn: "Drona Coaching Institute Admissions Landing Page",
    titleHi: "द्रोणा कोचिंग संस्थान — एडमिशन व कोर्स वेब पोर्टल",
    clientTypeEn: "Competitive Exam & Board Coaching Center",
    clientTypeHi: "प्रतियोगी परीक्षा एवं बोर्ड कोचिंग संस्थान",
    locationEn: "Varanasi, Uttar Pradesh",
    locationHi: "वाराणसी, उत्तर प्रदेश",
    highlightStat: "1.2s Fast Mobile Load • 2X Inquiries",
    challengeEn: "Admission inquiries were handled via paper forms. Students and parents lacked a single digital page detailing syllabus, faculty, and batch timings.",
    challengeHi: "एडमिशन के समय कागजी पर्चियों से काम होता था। छात्र और अभिभावक कोर्स विवरण, बैच समय और फैकल्टी की जानकारी एक जगह नहीं देख पाते थे।",
    solutionEn: "High-speed bilingual landing page with downloadable syllabus, batch timing table, student inquiry form with instant WhatsApp alerts, and Google Maps pin.",
    solutionHi: "हिंदी और इंग्लिश में आधुनिक वेब पेज तैयार किया गया जिसमें बैच का समय, सिलेबस डाउनलोड और व्हाट्सएप इंक्वायरी फॉर्म जोड़ा गया।",
    resultsEn: [
      "Mobile load speed under 1.2 seconds",
      "Direct student inquiries delivered instantly to founder's WhatsApp",
      "Paperless initial course inquiries",
    ],
    resultsHi: [
      "1.2 सेकंड में मोबाइल पर तुरंत लोड होने वाला पेज",
      "छात्रों की इंक्वायरी सीधे व्हाट्सएप पर उपलब्ध",
      "कागजी ब्रोशर छपवाने के खर्च में भारी बचत",
    ],
    tags: ["Education", "Next.js Web Page", "Bilingual Form"],
  },
  {
    id: "shree-vastram-boutique",
    category: "Retail",
    titleEn: "Shree Vastram Sarees & Ethnic Wear Local Store",
    titleHi: "श्री वस्त्रम साड़ी एवं एथनिक वियर — लोकल स्टोर प्रोफाइल",
    clientTypeEn: "Traditional Clothing & Saree Showroom",
    clientTypeHi: "कपड़ा एवं साड़ी शोरूम",
    locationEn: "Kanpur, Uttar Pradesh",
    locationHi: "कानपुर, उत्तर प्रदेश",
    highlightStat: "Top 3 Local Pack • Landmark Verified",
    challengeEn: "Out-of-town wedding shoppers could not find the showroom in the city market's dense alleyways.",
    challengeHi: "शादी की खरीदारी करने वाले बाहर के ग्राहक मुख्य बाजार की गलियों में दुकान का पता नहीं लगा पाते थे।",
    solutionEn: "Optimized landmark-referenced Google Maps pin, exterior entrance photos, seasonal wedding collection showcase, and printable QR stand for the cash counter.",
    solutionHi: "दुकान के सामने का बोर्ड फोटो, लैंडमार्क-युक्त मैप पिन और काउंटर के लिए आकर्षक रिव्यू QR स्टैंड तैयार किया गया।",
    resultsEn: [
      "Ranked in top local pack for wedding saree shopping searches",
      "Over 65 authentic customer reviews acquired via counter QR stand",
      "Shoppers navigate directly to the store without calling for directions",
    ],
    resultsHi: [
      "शादी की खरीदारी से जुड़े लोकल सर्च में पहले पेज पर स्थान",
      "काउंटर QR स्टैंड से 65+ संतुष्ट ग्राहकों के रिव्यू मिले",
      "ग्राहक बिना किसी परेशानी के सीधे दुकान के काउंटर तक पहुंचे",
    ],
    tags: ["Retail", "QR Stand", "Local SEO"],
  },
];
