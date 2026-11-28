"use client";

import React, { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles,
  ArrowRight,
  RotateCcw,
  MessageSquare,
  ShieldAlert,
  Award,
} from "lucide-react";

interface Question {
  id: number;
  titleHi: string;
  titleEn: string;
  subtitleHi: string;
  subtitleEn: string;
  options: {
    textHi: string;
    textEn: string;
    score: number;
    icon: "good" | "avg" | "bad";
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    titleHi: "1. Google Maps पर आपकी दुकान / क्लिनिक का GPS पिन कैसा है?",
    titleEn: "1. How accurate is your Google Maps doorstep GPS location?",
    subtitleHi: "क्या ग्राहक सीधे आपकी दुकान के सामने पहुंचते हैं या फोन करके रास्ता पूछते हैं?",
    subtitleEn: "Do customers reach directly to your entrance without calling for directions?",
    options: [
      {
        textHi: "बिल्कुल सही द्वार पर है, कभी कोई नहीं भटकता",
        textEn: "100% accurate at my doorstep, customers navigate directly",
        score: 25,
        icon: "good",
      },
      {
        textHi: "थोड़ा आगे-पीछे या गलत गली में है, ग्राहक भटक जाते हैं",
        textEn: "Slightly off or shows nearby lane, customers often get confused",
        score: 10,
        icon: "avg",
      },
      {
        textHi: "अभी तक Google Maps पर आधिकारिक प्रोफाइल ही नहीं बनी है",
        textEn: "Not listed yet or unverified on Google Maps",
        score: 0,
        icon: "bad",
      },
    ],
  },
  {
    id: 2,
    titleHi: "2. जब कोई आपके क्षेत्र में 'Best Shop / Clinic near me' सर्च करता है?",
    titleEn: "2. When locals search 'Best [your business] near me' on Google?",
    subtitleHi: "लोकल 3-पैक सर्च में आपकी दुकान की स्थिति क्या है?",
    subtitleEn: "Where does your listing appear in Google's Local 3-Pack?",
    options: [
      {
        textHi: "शीर्ष 3 परिणामों में फोटो और 4.8+ रेटिंग के साथ दिखती है",
        textEn: "Top 3 pack results with photos & solid 4.8+ rating",
        score: 25,
        icon: "good",
      },
      {
        textHi: "काफी नीचे (10वें-20वें नंबर पर) दिखती है, फोन कॉल्स कम आती हैं",
        textEn: "Buried deep on page 2 or 15th position, few calls",
        score: 10,
        icon: "avg",
      },
      {
        textHi: "सर्च में नाम ही नहीं आता, सिर्फ प्रतियोगी दुकानें दिखती हैं",
        textEn: "Doesn't show up at all; local competitors take all customers",
        score: 0,
        icon: "bad",
      },
    ],
  },
  {
    id: 3,
    titleHi: "3. रात में या दुकान बंद होने पर जब ग्राहक WhatsApp पर मैसेज करे?",
    titleEn: "3. When a customer messages you on WhatsApp after business hours?",
    subtitleHi: "क्या ग्राहक को तुरंत जवाब और कैटलॉग मिलता है?",
    subtitleEn: "Does the customer receive an immediate response & catalog?",
    options: [
      {
        textHi: "24/7 AI ऑटो-रिप्लाई तुरंत 2 सेकंड में कैटलॉग व जानकारी भेजता है",
        textEn: "Instant 24/7 AI auto-reply sends pricing & details within 2 seconds",
        score: 25,
        icon: "good",
      },
      {
        textHi: "केवल साधारण 'Away' मैसेज जाता है, आर्डर नहीं लिया जाता",
        textEn: "Standard default away message only, no structured catalog",
        score: 10,
        icon: "avg",
      },
      {
        textHi: "कोई जवाब नहीं जाता, अगली सुबह दुकान खुलने पर ही देख पाते हैं",
        textEn: "Zero reply until next working morning (customer buys elsewhere)",
        score: 0,
        icon: "bad",
      },
    ],
  },
  {
    id: 4,
    titleHi: "4. क्या आपके पास अपनी खुद की सुपरफास्ट मोबाइल वेबसाइट है?",
    titleEn: "4. Do you have a dedicated, fast mobile business website?",
    subtitleHi: "जहाँ ग्राहक आपके काम की तस्वीरें, रेट, रिव्यू और सेवाएं देख सकें?",
    subtitleEn: "Where customers can browse services, proof, reviews, and 1-tap call?",
    options: [
      {
        textHi: "हाँ, आधुनिक और सुपरफास्ट वेबसाइट है जो WhatsApp से जुड़ी है",
        textEn: "Yes, modern fast Next.js website connected directly to WhatsApp",
        score: 25,
        icon: "good",
      },
      {
        textHi: "केवल फेसबुक/इंस्टाग्राम पेज है, अपनी स्वतंत्र वेबसाइट नहीं है",
        textEn: "Only a social media page, no dedicated brand website",
        score: 10,
        icon: "avg",
      },
      {
        textHi: "कोई वेबसाइट या डिजिटल कैटलॉग नहीं है",
        textEn: "No website or digital assets at all",
        score: 0,
        icon: "bad",
      },
    ],
  },
];

export function AuditQuizSection() {
  const { lang } = useLanguage();
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const handleSelectOption = (score: number) => {
    const updated = [...answers, score];
    setAnswers(updated);
    if (currentStep + 1 < QUESTIONS.length) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const resetQuiz = () => {
    setAnswers([]);
    setCurrentStep(0);
    setIsCompleted(false);
  };

  const totalScore = answers.reduce((acc, curr) => acc + curr, 0);

  const getVerdict = (score: number) => {
    if (score >= 80) {
      return {
        badge: lang === "hi" ? "उत्कृष्ट डिजिटल उपस्थिति" : "Excellent Digital Presence",
        color: "text-emerald border-emerald/30 bg-emerald/10",
        summaryHi: "शानदार! आपकी डिजिटल नींव मजबूत है। अब आपको उन्नत WhatsApp ऑटोमेशन और लोकल कीवर्ड रैंकिंग से अपने लीड्स को 2 गुना करने की आवश्यकता है।",
        summaryEn: "Great job! Your digital foundation is strong. Focus on scaling WhatsApp automation and high-intent keyword dominance.",
      };
    } else if (score >= 45) {
      return {
        badge: lang === "hi" ? "मध्यम — 50% ग्राहक छूट रहे हैं" : "Moderate — Missing 50% Of Inquiries",
        color: "text-amber-600 dark:text-amber-400 border-amber-500/30 bg-amber-500/10",
        summaryHi: "सावधान! आपकी प्रोफाइल में कुछ महत्वपूर्ण कमियां हैं (जैसे गलत पिन, कमजोर रैंकिंग या धीमा रिप्लाई)। आसपास के प्रतिद्वंदी आपके ग्राहकों को खींच रहे हैं।",
        summaryEn: "Warning! Critical gaps detected (inaccurate pin, low ranking, slow replies). Local competitors are capturing high-intent nearby customers.",
      };
    } else {
      return {
        badge: lang === "hi" ? "गंभीर स्थिति — 80% ग्राहक प्रतिस्पर्धियों के पास" : "Critical — 80% Local Leads Lost",
        color: "text-rose-600 dark:text-rose-400 border-rose-500/30 bg-rose-500/10",
        summaryHi: "तत्काल सुधार की आवश्यकता! Google Maps और डिजिटल उपस्थिति न होने के कारण आप रोजाना दर्जनों नए ग्राहक और लाखों का कारोबार खो रहे हैं।",
        summaryEn: "Immediate action required! Without verified maps and automated replies, you are losing dozens of walking customers every week.",
      };
    }
  };

  const verdict = getVerdict(totalScore);

  const handleSendToFounder = () => {
    const text =
      lang === "hi"
        ? `नमस्ते अवनीश जी, मैंने राधे डिजिटल पर 'बिज़नेस रेडीनेस टेस्ट' दिया। मेरा स्कोर ${totalScore}/100 आया है (${verdict.badge})। कृपया मेरी दुकान की प्रोफाइल का फ्री ऑडिट करें और इसे सुधारने का प्लान बताएं।`
        : `Hello Awanish ji, I took the Radhey Digital Business Readiness Quiz. My score is ${totalScore}/100 (${verdict.badge}). Please audit my listing and help optimize it.`;
    const url = `https://wa.me/919415848436?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const currentQ = QUESTIONS[currentStep];

  return (
    <section id="audit-quiz" className="py-20 md:py-28 bg-obsidian border-t border-surface-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-emerald/30 bg-emerald/10 text-xs font-semibold text-mint">
            <Sparkles className="size-3.5 text-mint" />
            <span>{lang === "hi" ? "60-सेकंड बिज़नेस रेडीनेस टेस्ट" : "60-Second Business Diagnostic"}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight">
            {lang === "hi" ? (
              <>
                क्या आपका बिज़नेस Google पर{" "}
                <span className="bg-gradient-to-r from-emerald via-mint to-emerald bg-clip-text text-transparent">
                  ग्राहकों के लिए तैयार है?
                </span>
              </>
            ) : (
              <>
                Is Your Business{" "}
                <span className="bg-gradient-to-r from-emerald via-mint to-emerald bg-clip-text text-transparent">
                  Ready For Local Customers?
                </span>
              </>
            )}
          </h2>

          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {lang === "hi"
              ? "मात्र 4 आसान सवालों के जवाब दें और अपनी दुकान या क्लिनिक का वास्तविक डिजिटल हेल्थ स्कोर जानें।"
              : "Answer 4 quick diagnostic questions to discover your store's Google Maps and customer conversion score."}
          </p>
        </div>

        {/* Quiz Container */}
        <div className="mt-12 max-w-3xl mx-auto">
          {!isCompleted ? (
            <div className="rounded-3xl border border-surface-highlight bg-surface-card/95 backdrop-blur-2xl p-6 sm:p-10 shadow-2xl space-y-6">
              {/* Progress bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-text-muted">
                  <div className="flex items-center gap-2">
                    {currentStep > 0 && (
                      <button
                        onClick={() => {
                          setCurrentStep(currentStep - 1);
                          setAnswers(answers.slice(0, -1));
                        }}
                        className="text-text-muted hover:text-emerald text-xs font-medium flex items-center gap-1 transition-colors px-1.5 py-0.5 rounded hover:bg-surface-elevated"
                      >
                        ← {lang === "hi" ? "पिछला सवाल" : "Previous"}
                      </button>
                    )}
                    <span>
                      {lang === "hi" ? `सवाल ${currentStep + 1} / 4` : `Question ${currentStep + 1} of 4`}
                    </span>
                  </div>
                  <span className="text-emerald font-mono">
                    {Math.round(((currentStep + 1) / QUESTIONS.length) * 100)}%
                  </span>
                </div>
                <div className="w-full h-2 bg-surface-elevated rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald transition-all duration-300 rounded-full"
                    style={{ width: `${((currentStep + 1) / QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <div className="space-y-1.5 pt-2">
                <h3 className="text-lg sm:text-xl font-bold text-text-primary">
                  {lang === "hi" ? currentQ.titleHi : currentQ.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-text-muted">
                  {lang === "hi" ? currentQ.subtitleHi : currentQ.subtitleEn}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-3 pt-2">
                {currentQ.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelectOption(opt.score)}
                    className="w-full p-4 sm:p-5 rounded-2xl border border-surface-border bg-surface-elevated hover:bg-surface-highlight hover:border-emerald/50 text-left transition-all flex items-start gap-3.5 group active:scale-[0.99]"
                  >
                    <div className="size-6 rounded-full border border-surface-highlight bg-surface-card flex items-center justify-center shrink-0 mt-0.5 group-hover:border-emerald group-hover:bg-emerald/20 transition-all">
                      <div className="size-2 rounded-full bg-transparent group-hover:bg-emerald transition-colors" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-text-primary group-hover:text-emerald transition-colors leading-relaxed">
                        {lang === "hi" ? opt.textHi : opt.textEn}
                      </p>
                    </div>
                    <ArrowRight className="size-4 text-text-dim group-hover:text-emerald group-hover:translate-x-1 transition-all shrink-0 mt-0.5" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Results Card */
            <div className="rounded-3xl border border-surface-highlight bg-surface-card/95 backdrop-blur-2xl p-6 sm:p-10 shadow-2xl space-y-7 animate-in fade-in duration-300">
              {/* Score Header */}
              <div className="text-center space-y-3">
                <div className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border ${verdict.color}`}>
                  <Award className="size-4 shrink-0" />
                  <span>{verdict.badge}</span>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <span className="text-6xl sm:text-7xl font-black font-mono tracking-tight text-text-primary">
                    {totalScore}
                  </span>
                  <span className="text-2xl font-bold text-text-muted font-mono">/ 100</span>
                </div>

                <p className="text-xs sm:text-sm text-text-muted max-w-lg mx-auto leading-relaxed">
                  {lang === "hi" ? verdict.summaryHi : verdict.summaryEn}
                </p>
              </div>

              {/* Recommendation Box */}
              <div className="p-5 rounded-2xl bg-surface-elevated border border-surface-border space-y-3">
                <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="size-4 text-emerald" />
                  <span>{lang === "hi" ? "राधे डिजिटल का सुझाव:" : "Recommended Action Plan:"}</span>
                </h4>
                <ul className="space-y-2 text-xs text-text-muted">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
                    <span>
                      {lang === "hi"
                        ? "दुकान के गेट का सटीक GPS पिन व Google Business Profile सत्यापन।"
                        : "Verify exact entrance GPS pin and claim Google Business Profile."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
                    <span>
                      {lang === "hi"
                        ? "लोकल सर्च कीवर्ड्स व असली फोटो अपलोड कर लोकल 3-पैक में रैंक पाना।"
                        : "Optimize local categories & exterior signage photos to rank in top 3."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
                    <span>
                      {lang === "hi"
                        ? "24/7 WhatsApp AI ऑटो-रिप्लाई ताकि रात में भी कोई ग्राहक न छूटे।"
                        : "Deploy 24/7 WhatsApp AI auto-reply so zero inquiry drops overnight."}
                    </span>
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleSendToFounder}
                  className="flex-1 py-4 px-6 rounded-xl bg-emerald hover:bg-emerald/90 text-obsidian font-extrabold text-sm shadow-xl transition-all flex items-center justify-center gap-2 group active:scale-95"
                >
                  <MessageSquare className="size-4" />
                  <span>{lang === "hi" ? "व्हाट्सएप पर फ्री ऑडिट रिपोर्ट लें" : "Get Free WhatsApp Audit"}</span>
                  <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={resetQuiz}
                  className="py-3 px-5 rounded-xl border border-surface-border bg-surface-card hover:bg-surface-elevated text-text-muted hover:text-text-primary text-xs font-semibold transition-all flex items-center justify-center gap-2"
                >
                  <RotateCcw className="size-3.5" />
                  <span>{lang === "hi" ? "फिर से टेस्ट दें" : "Retake Test"}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
