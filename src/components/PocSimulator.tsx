import React, { useState, useRef, useEffect } from "react";
import { Languages, RotateCcw, Send, X } from "lucide-react";
import { SITE_LINKS } from "../data/portfolioConfig";
import { PROJECTS_DATA } from "../data/projectsData";

const BlinkingBotAvatar: React.FC = () => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-6 h-6"
    aria-hidden="true"
  >
    {/* Antenna */}
    <line x1="18" y1="3" x2="18" y2="7.5" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" />
    <circle cx="18" cy="2.8" r="1.8" fill="#7DD3FC" />
    {/* Head */}
    <rect
      x="5"
      y="7.5"
      width="26"
      height="22"
      rx="7"
      fill="#0369A1"
      stroke="#BAE6FD"
      strokeWidth="1.6"
    />
    {/* Visor */}
    <rect x="8.5" y="12" width="19" height="12" rx="4" fill="#0C4A6E" />
    {/* Blinking Eyes */}
    <ellipse cx="14" cy="17.5" rx="2.1" ry="2.6" fill="#7DD3FC" className="bot-eye-blink" />
    <ellipse cx="22" cy="17.5" rx="2.1" ry="2.6" fill="#7DD3FC" className="bot-eye-blink" />
    {/* Subtle Smile */}
    <path
      d="M15.2 21.5C16.2 22.4 19.8 22.4 20.8 21.5"
      stroke="#38BDF8"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

interface Message {
  sender: "agent" | "user";
  text: string;
}

interface PocSimulatorProps {
  onTriggerToast?: (msg: string) => void;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const PocSimulator: React.FC<PocSimulatorProps> = ({
  onTriggerToast,
  isOpen: controlledOpen,
  onOpenChange,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setOpen = (next: boolean) => {
    if (onOpenChange) {
      onOpenChange(next);
    } else {
      setInternalOpen(next);
    }
  };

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
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (chatStreamRef.current) {
      chatStreamRef.current.scrollTop = chatStreamRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleOpenEvent = () => setOpen(true);
    window.addEventListener("portfolio:open-assistant", handleOpenEvent);
    return () => window.removeEventListener("portfolio:open-assistant", handleOpenEvent);
  }, []);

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
        : "PKR setup estimates vary by solution: ApplyMaster (PKR 7,500–25,000), Multi-Branch CCTV Dashboard (PKR 20,000–65,000), AI Camera Security (from PKR 15,000), and Custom AI/ML builds (PKR 25,000–95,000+). Open any project card on the page to use its dedicated Cost Calculator.";
    }

    return ur
      ? "ندیم انجم ملٹی برانچ CCTV ڈیش بورڈز، اردو/انگریزی RAG چیٹ بوٹس، کمپیوٹر وژن اور بزنس آٹومیشن سسٹمز بناتے ہیں۔ کسی بھی پروجیکٹ کی تفصیل، ویڈیو یا PKR لاگت جاننے کے لیے پروجیکٹ کارڈ پر کلک کریں۔"
      : "Nadeem specializes in Multi-Branch CCTV Dashboards, Urdu/English RAG chatbots, Computer Vision, and custom AI automation workflows. Click any project card on the page to view its bilingual overview, video, GitHub code, and cost calculator.";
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
    }, 400);
  };

  const handleAgentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuery(inputValue);
  };

  const resetChat = () => {
    setMessages([getWelcomeMessage(lang)]);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Interactive Floating Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={isUr ? "میرے کام کے بارے میں پوچھیں" : "Ask About My Work"}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[75vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-sky-400/35 dark:border-sky-400/30 bg-white dark:bg-slate-950"
        >
          {/* Sky / Light Blue Header (shrink-0) */}
          <div className="shrink-0 bg-gradient-to-r from-sky-500 via-sky-600 to-blue-600 text-white px-4 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0 shadow-inner">
                <BlinkingBotAvatar />
              </div>
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="w-2 h-2 rounded-full bg-sky-100 animate-pulse shrink-0" />
                <h2 className={`font-display font-bold text-sm leading-tight truncate ${isUr ? "font-arabic" : ""}`}>
                  {isUr ? "میرے کام کے بارے میں پوچھیں" : "Ask About My Work"}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {/* EN | اردو Toggle */}
              <div className="inline-flex items-center rounded-lg border border-white/20 bg-black/15 p-0.5">
                <button
                  type="button"
                  onClick={() => handleLanguageChange("en")}
                  className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold transition-all ${
                    lang === "en"
                      ? "bg-white text-sky-700 shadow-sm"
                      : "text-sky-100 hover:text-white"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageChange("ur")}
                  className={`px-2 py-0.5 rounded-md font-sans text-[11px] font-bold transition-all flex items-center gap-1 ${
                    lang === "ur"
                      ? "bg-white text-sky-700 shadow-sm"
                      : "text-sky-100 hover:text-white"
                  }`}
                >
                  <Languages className="h-3 w-3" />
                  <span>اردو</span>
                </button>
              </div>

              <button
                type="button"
                onClick={resetChat}
                title={isUr ? "ری سیٹ" : "Reset"}
                aria-label={isUr ? "ری سیٹ" : "Reset chat"}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI Assistant"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Body (flex-1 overflow-y-auto) */}
          <div
            ref={chatStreamRef}
            className="flex-1 min-h-0 overflow-y-auto bg-slate-50/90 dark:bg-slate-950/90 p-3.5 sm:p-4 flex flex-col gap-3"
          >
            {messages.map((m, idx) => {
              const msgRtl = /[\u0600-\u06FF]/.test(m.text);
              return (
                <div key={idx} className="flex flex-col gap-1">
                  {m.sender === "agent" ? (
                    <div
                      dir={msgRtl ? "rtl" : "ltr"}
                      className="p-3.5 rounded-2xl rounded-tl-sm bg-white dark:bg-slate-900 border border-sky-400/25 shadow-sm"
                    >
                      <p
                        className={`text-[#0F172A] dark:text-slate-100 text-xs sm:text-[13px] leading-relaxed ${
                          msgRtl ? "font-arabic" : "font-sans"
                        }`}
                      >
                        {m.text}
                      </p>
                    </div>
                  ) : (
                    <div
                      dir={msgRtl ? "rtl" : "ltr"}
                      className={`self-end max-w-[85%] p-3 rounded-2xl rounded-tr-sm bg-sky-500 text-white text-xs sm:text-[13px] font-medium shadow-sm ${
                        msgRtl ? "font-arabic" : "font-sans"
                      }`}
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
                className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-sky-400/25 text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-sky-500 animate-ping" />
                <span>{isUr ? "جواب تیار کیا جا رہا ہے..." : "Preparing answer..."}</span>
              </div>
            )}
          </div>

          {/* Input Bar (shrink-0) */}
          <div className="shrink-0 bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-white/10 p-3">
            <form onSubmit={handleAgentSubmit} className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                dir={isUr ? "rtl" : "ltr"}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={
                  isUr
                    ? "پروجیکٹس یا قیمت کے بارے میں پوچھیں..."
                    : "Ask about CCTV, ApplyMaster, AI Security..."
                }
                className={`flex-1 min-w-0 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:border-sky-500 dark:bg-slate-900 dark:border-white/10 dark:text-slate-100 dark:focus:border-sky-400 dark:placeholder:text-slate-500 text-xs sm:text-sm focus:outline-none transition-colors ${
                  isUr ? "font-arabic" : "font-sans"
                }`}
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-xl bg-sky-500 hover:bg-sky-400 text-white flex items-center justify-center transition-all shadow-sm active:scale-95 shrink-0"
                aria-label="Send query"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Light-Blue Command Bar FAB Trigger */}
      <button
        type="button"
        onClick={() => setOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Minimize AI Assistant" : "Open AI Assistant"}
        className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-gradient-to-r from-sky-400 via-sky-500 to-blue-500 text-white font-sans font-semibold text-xs sm:text-sm shadow-[0_8px_28px_rgba(56,189,248,0.45)] hover:shadow-[0_12px_34px_rgba(56,189,248,0.65)] border border-sky-300/60 hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
      >
        {isOpen ? (
          <span className="flex items-center justify-center w-6 h-6 rounded-md bg-white/20 border border-white/30 text-white">
            <X className="w-3.5 h-3.5" />
          </span>
        ) : (
          <span className="flex items-end gap-0.5 h-4 px-1.5 py-1 rounded-md bg-white/20 border border-white/30">
            <span className="w-0.5 h-2.5 bg-white rounded-full eq-1" />
            <span className="w-0.5 h-3 bg-sky-100 rounded-full eq-2" />
            <span className="w-0.5 h-2 bg-white rounded-full eq-3" />
          </span>
        )}
        <span className={`tracking-tight whitespace-nowrap ${isUr ? "font-arabic" : ""}`}>
          {isUr ? "AI مدد" : "Ask AI"}
        </span>
      </button>
    </div>
  );
};
