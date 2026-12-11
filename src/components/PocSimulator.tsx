import React, { useState, useRef, useEffect } from "react";
import { Languages } from "lucide-react";
import { SITE_LINKS } from "../data/portfolioConfig";
import { PROJECTS_DATA } from "../data/projectsData";
import { handleSpotlightMove } from "../utils/spotlight";

interface Message {
  sender: "agent" | "user";
  text: string;
}

interface PocSimulatorProps {
  onTriggerToast?: (msg: string) => void;
}

export const PocSimulator: React.FC<PocSimulatorProps> = ({ onTriggerToast }) => {
  const [lang, setLang] = useState<"en" | "ur">("en");
  const isUr = lang === "ur";

  const getWelcomeMessage = (language: "en" | "ur"): Message => ({
    sender: "agent",
    text:
      language === "ur"
        ? "السلام علیکم! 👋 ندیم انجم کے نمایاں پروجیکٹس (ملٹی برانچ CCTV، ApplyMaster، اور سمارٹ کمرشل، ہوم اور اینیمل فارم AI سکیورٹی) یا کسی بھی AI آٹومیشن بلڈ کے بارے میں پوچھیں—یا نیچے موجود بٹن دبائیں!"
        : "Hello! 👋 Ask about Nadeem Anjum's featured builds (Multi-Branch CCTV, ApplyMaster, and Smart Commercial, Home & Animal Farm AI Security) or any custom AI automation—or tap a quick prompt below!",
  });

  const [messages, setMessages] = useState<Message[]>([getWelcomeMessage("en")]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const chatStreamRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chatStreamRef.current) {
      chatStreamRef.current.scrollTop = chatStreamRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleLanguageChange = (nextLang: "en" | "ur") => {
    setLang(nextLang);
    setMessages([getWelcomeMessage(nextLang)]);
  };

  const buildResponse = (query: string, language: "en" | "ur"): string => {
    const q = query.toLowerCase();
    const ur = language === "ur" || /[\u0600-\u06FF]/.test(query);

    const findProject = (id: string) => PROJECTS_DATA.find((p) => p.id === id);

    if (
      q.includes("cctv") ||
      q.includes("camera") ||
      q.includes("branch") ||
      q.includes("rtsp") ||
      q.includes("کیمر") ||
      q.includes("برانچ")
    ) {
      const cctv = findProject("multi-branch-cctv");
      if (cctv) {
        return ur
          ? `${cctv.ur.title}: ${cctv.ur.solution} (سیٹ اپ تخمینہ: 1–2 برانچز کے لیے PKR 20,000–25,000 اور 3–5 برانچز کے لیے PKR 45,000–65,000۔ لائیو ڈیمو: ${cctv.liveDemoUrl})`
          : `${cctv.en.title}: ${cctv.en.solution} (Setup estimate: PKR 20,000–25,000 for 1–2 branches, PKR 45,000–65,000 for 3–5 branches. Live Demo: ${cctv.liveDemoUrl})`;
      }
    }

    if (q.includes("applymaster") || q.includes("job") || q.includes("admission") || q.includes("اپلائی")) {
      const am = findProject("applymaster-automation");
      if (am) {
        return ur
          ? `${am.ur.title}: ${am.ur.solution} (پیکجز: Starter Set PKR 7,500، Smart RAG Pro PKR 15,000، Ultimate Elite PKR 25,000۔)`
          : `${am.en.title}: ${am.en.solution} (Tiers: Starter Set PKR 7,500, Smart RAG Pro PKR 15,000, Ultimate Elite PKR 25,000.)`;
      }
    }

    if (q.includes("eduguard") || q.includes("campus") || q.includes("exam") || q.includes("کیمپس")) {
      return ur
        ? "ایجو گارڈ AI (EduGuard): یونیورسٹیوں اور اسکولوں کے لیے اسمارٹ CCTV سسٹم جو کیمپس گیٹ پارکنگ، کلاس روم وائٹ بورڈ/حاضری اور امتحانی ہال میں مشکوک حرکات کو خودکار طریقے سے Excel اور Supabase میں ریکارڈ کرتا ہے۔"
        : "EduGuard AI: Smart campus and exam surveillance platform connecting to existing IP/CCTV feeds to log gate parking, classroom whiteboard/attendance activity, and exam hall alerts directly to Excel/CSV and Supabase.";
    }

    if (
      q.includes("farm") ||
      q.includes("chakki") ||
      q.includes("chaki") ||
      q.includes("animal") ||
      q.includes("home") ||
      q.includes("چکی") ||
      q.includes("فارم") ||
      q.includes("سکیورٹی") ||
      q.includes("اینیمل")
    ) {
      return ur
        ? "سمارٹ کمرشل، ہوم اور اینیمل فارم AI سکیورٹی: یہ سسٹم موجودہ CCTV کیمروں پر نوائز فلٹرنگ کے ساتھ کام کرتا ہے—کیڑے مکوڑوں، مکڑی، ہلتے پتوں، پرندوں اور آوارہ بلیوں کو نظر انداز کر کے چکی گیٹ، گھر کے دروازے اور اینیمل فارم کے 4 ورچوئل زونز کی اصل سرگرمی کو خودکار طریقے سے Excel/Google Sheets میں ریکارڈ کرتا ہے۔"
        : "Smart Commercial, Home & Animal Farm AI Security: Runs noise-filtered Computer Vision directly on existing CCTV cameras—filtering out insects, spiders, leaves, birds, and stray cats—while monitoring 4 virtual zones across Chakki gate unloading, Home entrance, and Animal Farm livestock areas with automated Excel/Sheets logging.";
    }

    if (q.includes("mind_dreams") || q.includes("mind")) {
      return ur
        ? "Mind_Dreams AI کسٹمر سپورٹ: Google Gemini اور Next.js 14 پر مبنی 24/7 چیٹ بوٹ جو کمپنی پالیسیوں کے مطابق جواب دیتا ہے اور 3-طرحہ Google Sheets سنک کے ذریعے آرڈر، ریفنڈ اور پے آؤٹ لاگ سنبھالتا ہے۔"
        : "Mind_Dreams AI Customer Support: 24/7 AI customer support chatbot built with Google Gemini and Next.js 14 grounded in company policies, with 3-way Google Sheets sync for order lookups, refund checks, and payout logging.";
    }

    if (q.includes("rag") || q.includes("document") || q.includes("chromadb") || q.includes("ڈاکیومنٹ")) {
      const rag = findProject("doc-rag");
      if (rag) {
        return ur ? `${rag.ur.title}: ${rag.ur.solution}` : `${rag.en.title}: ${rag.en.solution}`;
      }
    }

    if (q.includes("churn") || q.includes("ml") || q.includes("scoring")) {
      const churn = findProject("churn-scoring");
      if (churn) {
        return ur ? `${churn.ur.title}: ${churn.ur.solution}` : `${churn.en.title}: ${churn.en.solution}`;
      }
    }

    if (q.includes("education") || q.includes("degree") || q.includes("تعلیم") || q.includes("ڈگری")) {
      return ur
        ? "ندیم انجم نے ملتان، پاکستان سے کمپیوٹر سائنس میں ڈگری حاصل کی ہے اور ڈیٹا اسٹرکچرز، الگورتھمز، ڈیٹابیسز، Python ML (Scikit-Learn) اور LLM/RAG ایپلیکیشنز میں مہارت رکھتے ہیں۔"
        : "Nadeem graduated in Computer Science from Multan, Pakistan with foundations in data structures, algorithms, and relational databases, alongside AI & Python ML coursework (Scikit-Learn and LLM applications).";
    }

    if (q.includes("whatsapp") || q.includes("contact") || q.includes("رابطہ") || q.includes("واٹس ایپ")) {
      return ur
        ? `آپ ندیم سے براہِ راست WhatsApp (${SITE_LINKS.whatsappDisplay}) یا ای میل (${SITE_LINKS.email}) پر رابطہ کر سکتے ہیں۔ 48 گھنٹے میں ورکنگ POC ڈیلیوری دستیاب ہے۔`
        : `You can reach Nadeem directly on WhatsApp at ${SITE_LINKS.whatsappDisplay} or email ${SITE_LINKS.email}. He delivers working 48-hour POCs under a 50% deposit rule with 100% IP transfer.`;
    }

    if (
      q.includes("pack") ||
      q.includes("price") ||
      q.includes("pricing") ||
      q.includes("cost") ||
      q.includes("pkr") ||
      q.includes("قیمت") ||
      q.includes("لاگت") ||
      q.includes("پیکج")
    ) {
      return ur
        ? "پروجیکٹ کے مطابق PKR میں لاگت: ApplyMaster (PKR 7,500–25,000)، ملٹی برانچ CCTV ڈیش بورڈ (PKR 20,000–65,000)، کیمرہ AI سیکیورٹی (PKR 15,000 سے شروع)، اور کسٹم AI/ML پروڈکشن بلڈز (PKR 25,000–95,000+)۔ ہر پروجیکٹ کارڈ کے اندر اپنا کیلکولیٹر موجود ہے۔"
        : "PKR setup estimates vary by solution: ApplyMaster (PKR 7,500–25,000), Multi-Branch CCTV Dashboard (PKR 20,000–65,000), AI Camera Security (from PKR 15,000), and Custom AI/ML builds (PKR 25,000–95,000+). Open any project card above to use its dedicated Cost Calculator.";
    }

    return ur
      ? "ندیم انجم ملٹی برانچ CCTV ڈیش بورڈز، اردو/انگریزی RAG چیٹ بوٹس، کمپیوٹر وژن اور بزنس آٹومیشن سسٹمز بناتے ہیں۔ کسی بھی پروجیکٹ کی تفصیل، ویڈیو یا PKR لاگت جاننے کے لیے اوپر پروجیکٹ کارڈ پر کلک کریں۔"
      : "Nadeem specializes in Multi-Branch CCTV Dashboards, Urdu/English RAG chatbots, Computer Vision, and custom AI automation workflows. Click any project card above to view its bilingual overview, video, GitHub code, and cost calculator.";
  };

  const sendQuery = (query: string) => {
    if (!query.trim()) return;

    setMessages((prev) => [...prev, { sender: "user", text: query }]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const responseText = buildResponse(query, lang);

      setMessages((prev) => [
        ...prev,
        {
          sender: "agent",
          text: responseText,
        },
      ]);
      setIsTyping(false);

      if (onTriggerToast) {
        onTriggerToast(isUr ? "جواب لوڈ ہو گیا!" : "Answer loaded!");
      }
    }, 450);
  };

  const handleAgentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuery(inputValue);
  };

  const resetChat = () => {
    setMessages([getWelcomeMessage(lang)]);
  };

  const quickPrompts = isUr
    ? [
        { label: "ملٹی برانچ CCTV؟", query: "ملٹی برانچ CCTV ڈیش بورڈ کی تفصیل بتائیں" },
        { label: "ApplyMaster؟", query: "ApplyMaster پروجیکٹ کیا کرتا ہے؟" },
        {
          label: "سمارٹ کمرشل، ہوم اور اینیمل فارم AI سکیورٹی؟",
          query: "سمارٹ کمرشل، ہوم اور اینیمل فارم AI سکیورٹی کیسے کام کرتی ہے؟",
        },
      ]
    : [
        { label: "Multi-Branch CCTV?", query: "Tell me about the Multi-Branch CCTV Command Center" },
        { label: "ApplyMaster?", query: "What does ApplyMaster do?" },
        {
          label: "Smart Commercial, Home & Animal Farm AI Security",
          query: "Explain Smart Commercial, Home & Animal Farm AI Security",
        },
      ];

  return (
    <section className="w-full flex flex-col gap-6" id="interactive-agent">
      <div
        onMouseMove={handleSpotlightMove}
        className="w-full shining-card p-5 sm:p-6 flex flex-col justify-between min-h-[420px]"
      >
        {/* Header */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 dark:bg-[#22d3ee]/20 dark:text-[#22d3ee] dark:border-[#22d3ee]/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">smart_toy</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display font-bold text-[#0F172A] dark:text-white text-base sm:text-lg">
                {isUr ? "میرے کام کے بارے میں پوچھیں" : "Ask About My Work"}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-blue-50 text-blue-700 border border-blue-200 dark:bg-cyan-500/10 dark:text-[#22d3ee] dark:border-cyan-500/30">
                {isUr ? "گائیڈڈ سوال و جواب" : "Guided Q&A"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* EN / اردو Switcher */}
            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#080B11] p-0.5">
              <button
                type="button"
                onClick={() => handleLanguageChange("en")}
                className={`px-2 py-1 rounded-md font-mono text-[11px] font-bold transition-all ${
                  lang === "en"
                    ? "bg-[#0F172A] text-white dark:bg-[#22d3ee] dark:text-[#080B11]"
                    : "text-[#475569] hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange("ur")}
                className={`px-2 py-1 rounded-md font-sans text-xs font-bold transition-all flex items-center gap-1 ${
                  lang === "ur"
                    ? "bg-[#0F172A] text-white dark:bg-[#22d3ee] dark:text-[#080B11]"
                    : "text-[#475569] hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                <Languages className="h-3 w-3" />
                <span>اردو</span>
              </button>
            </div>

            <button
              type="button"
              onClick={resetChat}
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#475569] hover:text-[#0F172A] border border-slate-200 dark:bg-white/5 dark:hover:bg-white/10 dark:text-slate-300 dark:hover:text-white dark:border-white/10 font-mono text-xs flex items-center gap-1 transition-colors"
            >
              <span>&#8634;</span>
              <span>{isUr ? "ری سیٹ" : "Reset"}</span>
            </button>
          </div>
        </div>

        {/* Plain Honesty Notice */}
        <p dir={isUr ? "rtl" : "ltr"} className={`relative z-10 pt-3 text-xs font-mono text-[#64748B] dark:text-slate-400 ${isUr ? "font-arabic" : ""}`}>
          {isUr
            ? "جوابات میری CV اور موجودہ پروجیکٹس کے ڈیٹا سے تیار کیے گئے ہیں۔"
            : "Answers are grounded in my CV and live project catalog."}
        </p>

        {/* Chat Stream Area */}
        <div
          className="relative z-10 flex flex-col gap-4 my-3 p-3 sm:p-4 rounded-2xl bg-slate-50/90 border border-slate-200/70 dark:bg-transparent dark:border-0 dark:p-0 dark:py-4 overflow-y-auto max-h-[280px] pr-1"
          ref={chatStreamRef}
        >
          {messages.map((m, idx) => {
            const msgRtl = /[\u0600-\u06FF]/.test(m.text);
            return (
              <div key={idx} className="flex flex-col gap-1.5">
                {m.sender === "agent" ? (
                  <div
                    dir={msgRtl ? "rtl" : "ltr"}
                    className="flex flex-col gap-1.5 p-4 rounded-2xl rounded-tl-sm bg-white border border-slate-200/90 shadow-sm dark:bg-[#080B11]/90 dark:border-[#22d3ee]/30 dark:shadow-md"
                  >
                    <p className={`text-[#0F172A] dark:text-slate-200 text-xs sm:text-[13px] leading-relaxed ${msgRtl ? "font-arabic" : "font-sans"}`}>
                      {m.text}
                    </p>
                  </div>
                ) : (
                  <div
                    dir={msgRtl ? "rtl" : "ltr"}
                    className={`self-end max-w-md p-3 rounded-2xl rounded-tr-sm bg-gradient-to-r from-blue-600 to-indigo-600 text-white dark:from-[#22d3ee] dark:to-[#38bdf8] dark:text-[#080B11] text-xs sm:text-[13px] font-medium shadow-sm dark:shadow-md ${msgRtl ? "font-arabic" : ""}`}
                  >
                    {m.text}
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div
              dir={isUr ? "rtl" : "ltr"}
              className="p-3 rounded-xl bg-white border border-slate-200 text-xs font-mono text-[#475569] dark:bg-[#080B11]/80 dark:border-[#22d3ee]/30 dark:text-slate-400 flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-[#22d3ee] animate-ping"></span>
              <span>{isUr ? "جواب تیار کیا جا رہا ہے..." : "Preparing answer..."}</span>
            </div>
          )}
        </div>

        {/* Quick Prompts Chips & Input */}
        <div className="relative z-10 flex flex-col gap-3 pt-2">
          <div
            dir={isUr ? "rtl" : "ltr"}
            className="flex items-center gap-2 overflow-x-auto text-xs font-mono text-[#64748B] dark:text-slate-400"
          >
            <span className="shrink-0 text-[#64748B] dark:text-slate-500">
              {isUr ? "فوری سوالات:" : "Try Prompts:"}
            </span>
            {quickPrompts.map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={() => sendQuery(item.query)}
                className={`px-3 py-1 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-blue-700 border border-slate-200 text-[#475569] dark:bg-white/5 dark:hover:bg-[#22d3ee]/20 dark:hover:text-[#22d3ee] dark:border-white/10 dark:text-slate-300 text-[11px] transition-colors whitespace-nowrap ${isUr ? "font-arabic" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form onSubmit={handleAgentSubmit} className="flex items-center gap-2">
            <input
              type="text"
              dir={isUr ? "rtl" : "ltr"}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={
                isUr
                  ? "ملٹی برانچ CCTV، ApplyMaster، یا سمارٹ کمرشل/ہوم/فارم AI سکیورٹی کے بارے میں پوچھیں..."
                  : "Ask about Multi-Branch CCTV, ApplyMaster, or Smart Commercial, Home & Animal Farm AI Security..."
              }
              className={`flex-1 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#0F172A] placeholder:text-slate-400 focus:border-blue-600 dark:bg-[#080B11] dark:border-white/10 dark:text-slate-200 dark:focus:border-[#22d3ee] dark:placeholder:text-slate-500 text-xs sm:text-sm focus:outline-none transition-colors ${isUr ? "font-arabic" : "font-sans"}`}
            />
            <button
              type="submit"
              className="w-10 h-10 rounded-xl bg-[#0F172A] hover:bg-indigo-600 text-white dark:bg-[#22d3ee] dark:hover:bg-[#38bdf8] dark:text-[#080B11] flex items-center justify-center transition-all shadow-sm dark:shadow-[0_0_16px_rgba(34,211,238,0.35)] shrink-0 font-bold active:scale-95"
              aria-label="Send query"
            >
              <span className="material-symbols-outlined text-[18px]">send</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
