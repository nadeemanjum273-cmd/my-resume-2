import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";

export const Calculator: React.FC = () => {
  const [hours, setHours] = useState<number>(15);
  const { isDark } = useTheme();

  const monthlySavings = hours * 30 * 4;
  const annualSavings = monthlySavings * 12;

  const getPackageInfo = (h: number) => {
    if (h <= 10) {
      return {
        badge: "STARTER",
        price: "$350",
        name: "TIER 1: STARTER",
        desc: "24/7 web inquiry capture chatbot trained on your company FAQs with automated spreadsheet sync.",
        features: [
          "Web AI Chatbot",
          "FAQ Knowledge Training",
          "Google Sheets Sync",
        ],
      };
    } else if (h <= 25) {
      return {
        badge: "POPULAR",
        price: "$650",
        name: "TIER 2: GROWTH",
        desc: "High-ROI omnichannel suite: Web + WhatsApp Cloud bot with automated lead qualification and instant webhook alerts.",
        features: [
          "Web + WhatsApp AI Bot",
          "Lead Qualification Flow",
          "n8n Slack / Email Alert",
        ],
      };
    } else {
      return {
        badge: "ENTERPRISE",
        price: "$1,200",
        name: "TIER 3: ENTERPRISE",
        desc: "Full-scale custom autonomous agent pipeline with complete n8n synchronization and custom interactive Streamlit dashboard.",
        features: [
          "Web + WhatsApp AI Bot",
          "Full n8n Sync Pipeline",
          "Custom Streamlit Dash",
        ],
      };
    }
  };

  const currentPkg = getPackageInfo(hours);
  const sliderPercentage = ((hours - 5) / (40 - 5)) * 100;

  return (
    <section className="w-full" id="roi-calculator">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column (5 Cols): Title, Subtitle, and Hours Slider Card */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-[#22d3ee]/10 dark:text-[#22d3ee] dark:border-[#22d3ee]/30 font-mono text-xs font-bold dark:shadow-[0_0_12px_rgba(34,211,238,0.2)]">
              <span>⚡</span>
              <span>INTERACTIVE ROI SAVINGS CALCULATOR</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-tight">
              Estimate Your Monthly Savings
            </h2>

            <p className="text-[#475569] dark:text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
              Move the slider to estimate how many manual hours your staff spends weekly answering repetitive inquiries, routing leads, and copying data between tools.
            </p>
          </div>

          {/* Hours Slider Card */}
          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] dark:bg-[#0B0F17]/90 dark:backdrop-blur-xl dark:border-white/10 dark:shadow-2xl p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#0F172A] dark:text-white text-base sm:text-lg font-display font-bold">
                Hours Wasted Weekly:
              </span>
              <div className="px-4 py-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 dark:bg-[#080B11] dark:border-[#22d3ee]/50 dark:text-[#22d3ee] font-mono text-base sm:text-lg font-bold tabular-nums dark:shadow-[0_0_18px_rgba(34,211,238,0.25)] shrink-0">
                {hours} Hours / week
              </div>
            </div>

            {/* Slider */}
            <div className="flex flex-col gap-2.5 pt-1">
              <input
                type="range"
                min="5"
                max="40"
                step="1"
                value={hours}
                onChange={(e) => setHours(parseInt(e.target.value, 10))}
                style={{
                  background: isDark
                    ? `linear-gradient(to right, #22d3ee 0%, #22d3ee ${sliderPercentage}%, #1e293b ${sliderPercentage}%, #1e293b 100%)`
                    : `linear-gradient(to right, #2563EB 0%, #2563EB ${sliderPercentage}%, #E2E8F0 ${sliderPercentage}%, #E2E8F0 100%)`,
                }}
                className="w-full h-3 rounded-full appearance-none cursor-pointer outline-none transition-all border border-slate-200 dark:border-white/10"
                aria-label="Hours Wasted Weekly Slider"
              />

              <div className="flex justify-between text-[11px] sm:text-xs font-mono text-[#64748B] dark:text-slate-400 pt-0.5">
                <span>5 hrs (Small Team)</span>
                <span>20 hrs (Growing Agency)</span>
                <span>40 hrs (High Volume)</span>
              </div>
            </div>

            {/* Subtle Info Note */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 dark:bg-[#080B11]/70 dark:border-white/5 text-[11px] font-mono text-[#475569] dark:text-slate-400 flex items-start gap-2 leading-relaxed">
              <span className="material-symbols-outlined text-blue-600 dark:text-[#22d3ee] text-[16px] shrink-0 mt-0.5">
                info
              </span>
              <span>Based on conservative $30/hr blended labor cost + 30% reduction in lead leakage.</span>
            </div>
          </div>
        </div>

        {/* Right Column (7 Cols): Master Metrics & Active Package Card */}
        <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] dark:bg-[#0B0F17]/90 dark:backdrop-blur-xl dark:border-white/10 dark:shadow-2xl p-6 sm:p-8 flex flex-col gap-6">
          {/* Top Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-2">
            <div className="flex flex-col gap-1">
              <span className="text-xs sm:text-sm font-mono text-[#64748B] dark:text-slate-400">
                Monthly Labor Recovered:
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-display font-extrabold text-emerald-600 dark:text-[#34d399] tracking-tight tabular-nums glow-emerald">
                  ${monthlySavings.toLocaleString()}
                </span>
                <span className="text-xs font-mono text-[#64748B] dark:text-slate-400 font-medium">
                  USD/mo
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-xs sm:text-sm font-mono text-[#64748B] dark:text-slate-400">
                Annualized Lost Value:
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-display font-extrabold text-[#0F172A] dark:text-white tracking-tight tabular-nums">
                  ${annualSavings.toLocaleString()}
                </span>
                <span className="text-xs font-mono text-[#64748B] dark:text-slate-400 font-medium">
                  USD/yr
                </span>
              </div>
            </div>
          </div>

          {/* Inner Package Card */}
          <div className="rounded-2xl bg-[#F8FAFC] border border-blue-200/80 dark:bg-[#080B11]/95 dark:border-[#22d3ee]/40 p-5 sm:p-6 flex flex-col gap-4 shadow-sm dark:shadow-[0_0_24px_rgba(34,211,238,0.15)] relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-200/80 dark:border-white/5">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-[#22d3ee]/10 dark:text-[#22d3ee] dark:border-[#22d3ee]/30 font-mono text-xs font-bold flex items-center gap-1.5">
                <span>★</span>
                <span>{currentPkg.badge}</span>
              </span>

              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-display font-extrabold text-blue-600 dark:text-[#22d3ee] tabular-nums">
                  {currentPkg.price}
                </span>
                <span className="text-[11px] sm:text-xs font-mono text-[#64748B] dark:text-slate-400">
                  Fixed Price &bull; 50% Deposit
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <h3 className="text-base sm:text-lg font-display font-bold text-[#0F172A] dark:text-white tracking-tight">
                {currentPkg.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 font-sans leading-relaxed">
                {currentPkg.desc}
              </p>
            </div>

            <div className="flex flex-col gap-2 pt-1 font-mono text-xs sm:text-[13px] text-[#0F172A] dark:text-slate-200">
              {currentPkg.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-blue-600 dark:text-[#22d3ee] text-[18px] shrink-0">
                    check_circle
                  </span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <a
              href="#demo-form"
              className="w-full py-3.5 rounded-full bg-[#0F172A] hover:bg-indigo-600 text-white dark:bg-[#22d3ee] dark:hover:bg-[#38bdf8] dark:text-[#080B11] font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-center transition-all duration-300 shadow-sm hover:shadow-md dark:shadow-[0_0_24px_rgba(34,211,238,0.4)] dark:hover:shadow-[0_0_32px_rgba(34,211,238,0.6)] hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 mt-2"
            >
              <span>LOCK IN THIS PACKAGE ({currentPkg.price})</span>
              <span className="text-base">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
