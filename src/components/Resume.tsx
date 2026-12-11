import React from "react";

export const Resume: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="w-full flex flex-col gap-8" id="experience">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-white/5">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-[#0F172A] dark:text-white tracking-tight">
          Experience &amp; Qualifications
        </h2>

        {/* Print / Save CV (PDF) Button */}
        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white hover:bg-slate-100 text-[#0F172A] border border-slate-200 dark:bg-[#0B0F17] dark:hover:bg-white/10 dark:text-slate-200 dark:hover:text-white dark:border-white/15 dark:hover:border-white/30 font-mono text-xs font-medium transition-all shadow-sm dark:shadow-md shrink-0 self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px] text-blue-600 dark:text-[#22d3ee]">print</span>
          <span>Print / Save CV (PDF)</span>
        </button>
      </div>

      {/* Main 2-Column Split: Timeline & Client Delivery Promises */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (7 Cols): Experience & Education Timeline */}
        <div className="lg:col-span-7 flex flex-col gap-10 relative pl-5 sm:pl-6 border-l-2 border-slate-200 dark:border-white/10 ml-1 sm:ml-2">
          {/* Node 1: Mind_Dreams — Personal Project */}
          <div className="relative flex flex-col gap-3">
            <span className="absolute -left-[29px] sm:-left-[33px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-blue-600 dark:bg-[#080B11] dark:border-[#22d3ee] dark:shadow-[0_0_12px_rgba(34,211,238,0.6)]"></span>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="material-symbols-outlined text-blue-600 dark:text-[#22d3ee] text-[20px] shrink-0">
                  auto_awesome
                </span>
                <h3 className="font-display font-bold text-base sm:text-lg lg:text-xl text-[#0F172A] dark:text-white tracking-tight">
                  Mind_Dreams — AI Customer Support Chatbot
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 dark:bg-purple-500/15 dark:border-purple-400/40 dark:text-purple-300 font-mono text-[10px] font-bold">
                  Personal Project
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 dark:bg-[#082f49]/70 dark:border-[#0284c7]/50 dark:text-[#38bdf8] font-mono text-[11px] sm:text-xs font-semibold shrink-0">
                Oct 2026
              </span>
            </div>

            <p className="text-[#475569] dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-sans">
              Personal project: 24/7 AI customer support chatbot built with Google Gemini, Next.js 14, and 3-way Google Sheets synchronization for order lookups, refund eligibility checks, and payout logging.
            </p>

            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
              <span className="px-2.5 sm:px-3 py-1 rounded-lg bg-white border border-slate-200 text-[#0F172A] dark:bg-[#080B11] dark:border-white/10 font-mono text-[11px] sm:text-xs dark:text-slate-300">
                Next.js 14
              </span>
              <span className="px-2.5 sm:px-3 py-1 rounded-lg bg-white border border-slate-200 text-[#0F172A] dark:bg-[#080B11] dark:border-white/10 font-mono text-[11px] sm:text-xs dark:text-slate-300">
                Google Gemini API
              </span>
              <span className="px-2.5 sm:px-3 py-1 rounded-lg bg-white border border-slate-200 text-[#0F172A] dark:bg-[#080B11] dark:border-white/10 font-mono text-[11px] sm:text-xs dark:text-slate-300">
                Google Sheets API
              </span>
              <span className="px-2.5 sm:px-3 py-1 rounded-lg bg-white border border-slate-200 text-[#0F172A] dark:bg-[#080B11] dark:border-white/10 font-mono text-[11px] sm:text-xs dark:text-slate-300">
                Tailwind CSS
              </span>
            </div>

            <a
              href="https://github.com/nadeemanjum273-cmd/Mind_Dream-Agent"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-blue-600 hover:text-indigo-600 dark:text-[#22d3ee] dark:hover:text-[#38bdf8] font-mono text-[11px] sm:text-xs transition-colors pt-1 group break-words"
            >
              <span className="material-symbols-outlined text-[15px] text-blue-600 dark:text-[#22d3ee] shrink-0">
                terminal
              </span>
              <span className="underline-offset-4 group-hover:underline">
                github.com/nadeemanjum273-cmd/Mind_Dream-Agent
              </span>
              <span className="text-xs shrink-0 font-bold">↗</span>
            </a>
          </div>

          {/* Node 2: Independent AI Automation Consultant */}
          <div className="relative flex flex-col gap-3">
            <span className="absolute -left-[29px] sm:-left-[33px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-slate-400 dark:bg-[#080B11] dark:border-slate-400"></span>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-slate-600 dark:text-slate-300 text-[20px] shrink-0">
                  work
                </span>
                <h3 className="font-display font-bold text-base sm:text-lg lg:text-xl text-[#0F172A] dark:text-white tracking-tight">
                  Independent AI Automation Consultant
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-[#475569] dark:bg-white/5 dark:border-white/10 dark:text-slate-300 font-mono text-[11px] sm:text-xs font-semibold shrink-0">
                2026 — Present
              </span>
            </div>

            <p className="text-[#475569] dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-sans">
              Architects and deploys 24/7 lead qualification chatbots, webhook pipelines, and autonomous ReAct agents for small-to-medium enterprises (3–20 staff).
            </p>

            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-0.5">
              <span className="px-2.5 sm:px-3 py-1 rounded-lg bg-white border border-slate-200 text-[#0F172A] dark:bg-[#080B11] dark:border-white/10 font-mono text-[11px] sm:text-xs dark:text-slate-300">
                Voiceflow &amp; WhatsApp API
              </span>
              <span className="px-2.5 sm:px-3 py-1 rounded-lg bg-white border border-slate-200 text-[#0F172A] dark:bg-[#080B11] dark:border-white/10 font-mono text-[11px] sm:text-xs dark:text-slate-300">
                n8n Webhook Pipelines
              </span>
              <span className="px-2.5 sm:px-3 py-1 rounded-lg bg-white border border-slate-200 text-[#0F172A] dark:bg-[#080B11] dark:border-white/10 font-mono text-[11px] sm:text-xs dark:text-slate-300">
                Autonomous ReAct Agents
              </span>
              <span className="px-2.5 sm:px-3 py-1 rounded-lg bg-white border border-slate-200 text-[#0F172A] dark:bg-[#080B11] dark:border-white/10 font-mono text-[11px] sm:text-xs dark:text-slate-300">
                100% IP Client Transfer
              </span>
            </div>

            <div className="flex flex-col gap-2 pt-1 text-[#475569] dark:text-slate-300 text-xs sm:text-sm font-sans">
              <div className="flex items-start gap-2.5">
                <span className="text-blue-600 dark:text-[#22d3ee] text-xs mt-0.5 shrink-0 font-bold">›</span>
                <span className="leading-relaxed">
                  Integrated Voiceflow with WhatsApp Cloud API to capture and qualify after-hours inbound inquiries.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-blue-600 dark:text-[#22d3ee] text-xs mt-0.5 shrink-0 font-bold">›</span>
                <span className="leading-relaxed">
                  Engineered n8n webhook pipelines orchestrating real-time lead routing and CRM synchronization.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-blue-600 dark:text-[#22d3ee] text-xs mt-0.5 shrink-0 font-bold">›</span>
                <span className="leading-relaxed">
                  Authored clean, documented deployment handoffs with 100% intellectual property transfer to clients.
                </span>
              </div>
            </div>
          </div>

          {/* Node 3: Graduation in Computer Science */}
          <div className="relative flex flex-col gap-3">
            <span className="absolute -left-[29px] sm:-left-[33px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-emerald-500 dark:bg-[#080B11] dark:border-emerald-400 dark:shadow-[0_0_12px_rgba(52,211,153,0.5)]"></span>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-[20px] shrink-0">
                  school
                </span>
                <h3 className="font-display font-bold text-base sm:text-lg lg:text-xl text-[#0F172A] dark:text-white tracking-tight">
                  Graduation in Computer Science
                </h3>
              </div>
            </div>

            <p className="text-[#475569] dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-sans">
              Completed formal graduation in Computer Science with focus on software engineering, data structures, algorithms, databases, and applied computational systems.
            </p>
          </div>

          {/* Node 4: Data Science & AI Fellow */}
          <div className="relative flex flex-col gap-3">
            <span className="absolute -left-[29px] sm:-left-[33px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-indigo-500 dark:bg-[#080B11] dark:border-[#c084fc] dark:shadow-[0_0_12px_rgba(192,132,252,0.5)]"></span>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-indigo-600 dark:text-[#c084fc] text-[20px] shrink-0">
                  school
                </span>
                <h3 className="font-display font-bold text-base sm:text-lg lg:text-xl text-[#0F172A] dark:text-white tracking-tight">
                  Data Science &amp; AI Fellow
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 dark:bg-[#3b0764]/60 dark:border-[#a855f7]/40 dark:text-[#c084fc] font-mono text-[11px] sm:text-xs font-semibold shrink-0">
                Specialization
              </span>
            </div>

            <p className="text-[#475569] dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-sans">
              Specialized in foundational data science, machine learning algorithms, statistical model validation, and modern generative AI agent swarms.
            </p>

            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
              <span className="px-2.5 sm:px-3 py-1 rounded-lg bg-white border border-slate-200 text-[#0F172A] dark:bg-[#080B11] dark:border-white/10 font-mono text-[11px] sm:text-xs dark:text-slate-300">
                Python Data Science (Pandas/NumPy)
              </span>
              <span className="px-2.5 sm:px-3 py-1 rounded-lg bg-white border border-slate-200 text-[#0F172A] dark:bg-[#080B11] dark:border-white/10 font-mono text-[11px] sm:text-xs dark:text-slate-300">
                Scikit-Learn (Trees &amp; KNN)
              </span>
              <span className="px-2.5 sm:px-3 py-1 rounded-lg bg-white border border-slate-200 text-[#0F172A] dark:bg-[#080B11] dark:border-white/10 font-mono text-[11px] sm:text-xs dark:text-slate-300">
                ROC-AUC Validation
              </span>
              <span className="px-2.5 sm:px-3 py-1 rounded-lg bg-white border border-slate-200 text-[#0F172A] dark:bg-[#080B11] dark:border-white/10 font-mono text-[11px] sm:text-xs dark:text-slate-300">
                RAG &amp; Vector Embeddings
              </span>
            </div>
          </div>
        </div>

        {/* Right Column (5 Cols): Client Delivery Promises Card */}
        <div className="lg:col-span-5 shining-card-emerald p-5 sm:p-7 flex flex-col gap-5">
          <div className="flex items-center gap-2.5 pb-2 border-b border-slate-200/80 dark:border-white/10">
            <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-[22px]">
              check_circle
            </span>
            <h3 className="font-display font-bold text-base sm:text-lg text-[#0F172A] dark:text-white">
              Client Delivery Promises
            </h3>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-[20px] shrink-0 mt-0.5">
                check_circle
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-sans text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white">
                  50% Deposit Rule:
                </span>
                <p className="text-[#475569] dark:text-slate-300 text-xs sm:text-[13px] leading-relaxed font-sans">
                  50% upfront to initiate sprint kickoff; remaining 50% only upon live staging verification.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-[20px] shrink-0 mt-0.5">
                check_circle
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-sans text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white">
                  100% IP Transfer:
                </span>
                <p className="text-[#475569] dark:text-slate-300 text-xs sm:text-[13px] leading-relaxed font-sans">
                  You own all workflow code, system prompts, API keys, and documentation with zero vendor lock-in.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-[20px] shrink-0 mt-0.5">
                check_circle
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-sans text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white">
                  4-Day Delivery SLA:
                </span>
                <p className="text-[#475569] dark:text-slate-300 text-xs sm:text-[13px] leading-relaxed font-sans">
                  Working prototype delivered in 48–96 hours for rapid testing and real-world deployment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
