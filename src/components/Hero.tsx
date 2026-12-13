import React from "react";
import { ArrowRight, Download, Github, MessageSquareText, FolderKanban } from "lucide-react";
import { HERO_STATS, SITE_LINKS } from "../data/portfolioConfig";
import { handleSpotlightMove } from "../utils/spotlight";

interface HeroProps {
  onTriggerToast?: (msg: string) => void;
  onOpenVideoModal?: () => void;
  onOpenAssistant?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onTriggerToast,
  onOpenVideoModal,
  onOpenAssistant,
}) => {
  return (
    <section className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-4" id="hero">
      {/* Left Column (7 Cols) */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        {/* Main Display Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-display font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-[1.12]">
          Transforming Business <br />
          Workflows into <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 dark:from-[#22d3ee] dark:via-[#38bdf8] dark:to-[#a855f7]">
            Intelligent AI Systems.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-[#475569] dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl font-sans">
          I build custom <strong className="text-[#0F172A] dark:text-white font-bold">24/7 Lead Chatbots</strong>,{" "}
          <strong className="text-[#0F172A] dark:text-white font-bold">Autonomous Agents</strong>, and{" "}
          <strong className="text-[#0F172A] dark:text-white font-bold">n8n Workflow Automations</strong> backed by deep Data Science &amp; Python ML foundations.
        </p>

        {/* Primary & Secondary CTA Buttons */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
          <a
            href="#demo-form"
            className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-[#0F172A] hover:bg-indigo-600 text-white dark:bg-gradient-to-r dark:from-[#22d3ee] dark:to-[#a855f7] dark:text-[#080B11] font-sans dark:font-mono font-semibold dark:font-bold text-xs sm:text-[13px] dark:text-xs dark:uppercase tracking-tight dark:tracking-wider transition-all duration-300 shadow-sm hover:shadow-lg dark:shadow-[0_0_24px_rgba(34,211,238,0.35)] dark:hover:shadow-[0_0_32px_rgba(168,85,247,0.5)] hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <span>Start an AI Automation Project</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>

          {SITE_LINKS.hasCvPdf ? (
            <a
              href={SITE_LINKS.cvPdfPath}
              download={SITE_LINKS.cvDownloadFilename}
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-white hover:bg-[#F1F5F9] text-slate-800 border border-[#E2E8F0] hover:border-slate-300 dark:bg-[#0B0F17] dark:hover:bg-white/10 dark:text-white dark:border-white/20 dark:hover:border-[#22d3ee]/50 font-sans dark:font-mono font-semibold dark:font-medium text-xs dark:uppercase tracking-tight dark:tracking-wider transition-all shadow-sm active:scale-[0.98]"
            >
              <Download className="w-4 h-4 text-blue-600 dark:text-[#22d3ee] shrink-0" />
              <span>Download CV</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (onTriggerToast) {
                  onTriggerToast("Opening printable CV view (Save as PDF).");
                }
                window.print();
              }}
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-white hover:bg-[#F1F5F9] text-slate-800 border border-[#E2E8F0] hover:border-slate-300 dark:bg-[#0B0F17] dark:hover:bg-white/10 dark:text-white dark:border-white/20 dark:hover:border-[#22d3ee]/50 font-sans dark:font-mono font-semibold dark:font-medium text-xs dark:uppercase tracking-tight dark:tracking-wider transition-all shadow-sm active:scale-[0.98]"
            >
              <Download className="w-4 h-4 text-blue-600 dark:text-[#22d3ee] shrink-0" />
              <span>Print / Save CV</span>
            </button>
          )}

          <a
            href={SITE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-[#F1F5F9] text-slate-800 border border-[#E2E8F0] hover:border-slate-300 dark:bg-[#0B0F17] dark:hover:bg-white/10 dark:text-slate-200 dark:hover:text-white dark:border-white/15 dark:hover:border-white/35 font-sans dark:font-mono font-semibold dark:font-medium text-xs dark:uppercase tracking-tight dark:tracking-wider transition-all shadow-sm active:scale-[0.98]"
          >
            <Github className="w-4 h-4 text-slate-700 dark:text-slate-300 shrink-0" />
            <span>GitHub</span>
          </a>
        </div>

        {/* Tertiary Navigation Links */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-sans dark:font-mono text-[#64748B] dark:text-slate-400">
          <a
            href="#interactive-agent"
            onClick={(e) => {
              e.preventDefault();
              onOpenAssistant?.();
            }}
            className="inline-flex items-center gap-1.5 text-[#475569] hover:text-blue-600 dark:text-slate-300 dark:hover:text-[#22d3ee] transition-colors underline underline-offset-4 decoration-slate-300 dark:decoration-white/20 hover:decoration-blue-600 dark:hover:decoration-[#22d3ee]"
          >
            <MessageSquareText className="w-3.5 h-3.5 text-blue-600 dark:text-[#22d3ee]" />
            <span>Launch Portfolio Chatbot</span>
          </a>
          <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
            &bull;
          </span>
          <a
            href="#deployments"
            className="inline-flex items-center gap-1.5 text-[#475569] hover:text-indigo-600 dark:text-slate-300 dark:hover:text-[#22d3ee] transition-colors underline underline-offset-4 decoration-slate-300 dark:decoration-white/20 hover:decoration-indigo-600 dark:hover:decoration-[#22d3ee]"
          >
            <FolderKanban className="w-3.5 h-3.5 text-indigo-600 dark:text-[#a855f7]" />
            <span>Explore Projects</span>
          </a>
        </div>

        {/* 3 Bento Metric KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
          {HERO_STATS.map((stat, idx) => {
            const indicatorClass =
              idx === 0
                ? "bg-[#0F172A] dark:bg-white/60"
                : idx === 1
                ? "bg-blue-600 dark:bg-[#38bdf8]"
                : "bg-emerald-500 dark:bg-[#34d399]";
            return (
              <div
                key={stat.label}
                onMouseMove={handleSpotlightMove}
                className="shining-card p-4 flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between relative z-10">
                  <span className={`text-2xl sm:text-3xl font-display font-extrabold tabular-nums leading-none ${stat.accentClass}`}>
                    {stat.value}
                  </span>
                  <span className={`w-2 h-2 rounded-full ${indicatorClass}`} />
                </div>
                <span className="text-[11px] font-mono text-[#64748B] dark:text-slate-400 relative z-10">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Column (5 Cols): Gallery-Grade White Studio Bento Card (Light) & Cyber Card (Dark) */}
      <div className="lg:col-span-5 flex flex-col">
        <div
          onMouseMove={handleSpotlightMove}
          className="spotlight-surface relative overflow-hidden bg-white border border-slate-200/90 shadow-xl shadow-slate-900/5 p-3 sm:p-4 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10 dark:shining-card dark:p-6 dark:rounded-2xl flex flex-col items-center gap-4 text-center"
        >
          {/* Portrait Photo Container */}
          <div className="w-full max-w-[320px] aspect-[4/5] rounded-2xl overflow-hidden ring-1 ring-slate-900/5 dark:ring-0 dark:border-2 dark:border-[#38bdf8] dark:shadow-[0_0_35px_rgba(56,189,248,0.35)] bg-gradient-to-b from-[#38bdf8] to-[#0284c7] relative group z-10">
            <img
              src="/IMG_0048.JPG"
              alt="Nadeem Anjum"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/profile.jpg";
              }}
            />
          </div>

          {/* Typographic Footer */}
          <div className="flex flex-col gap-1 pt-1 relative z-10">
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Nadeem Anjum
            </h2>
            <p className="font-mono text-xs sm:text-[13px] text-[#2563EB] dark:text-[#22d3ee] font-semibold tracking-wide uppercase">
              AI Solutions Architect &amp; Automation Specialist
            </p>
          </div>

          {/* Watch 60-Sec Intro / Video Demo Button */}
          <button
            onClick={onOpenVideoModal}
            className="relative z-10 w-full max-w-[320px] py-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 text-[#0F172A] hover:text-blue-700 border border-slate-200 hover:border-blue-200 dark:bg-[#080B11] dark:hover:bg-[#22d3ee]/10 dark:text-[#22d3ee] dark:border-[#22d3ee]/40 font-sans dark:font-mono text-xs font-semibold dark:font-bold transition-all duration-300 flex items-center justify-center gap-2 shadow-sm active:scale-[0.98]"
          >
            <span className="text-blue-600 dark:text-[#22d3ee]">▶</span>
            <span>Watch 60-Sec Intro / Video Demo</span>
          </button>
        </div>
      </div>
    </section>
  );
};
