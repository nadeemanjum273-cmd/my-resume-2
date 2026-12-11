import React from 'react';
import { GraduationCap, ShieldCheck, ArrowUpRight, Radio } from 'lucide-react';

interface SurveillanceDemoDockProps {
  onNavigate: (path: string) => void;
}

/**
 * Dual-launch interactive demo dock for Campus & Exam AI and Chaki, Farm & Home AI.
 */
export default function SurveillanceDemoDock({ onNavigate }: SurveillanceDemoDockProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mt-2 rounded-2xl border border-slate-200/80 bg-slate-50/90 dark:border-white/10 dark:bg-slate-950/60 p-4 backdrop-blur-md transition-colors">
      {/* Top Status Header */}
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B] dark:text-slate-400">
          <Radio className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
          Interactive Sample Demos
        </span>
        <span className="rounded-full border border-slate-200 bg-white text-[#475569] dark:border-white/10 dark:bg-white/5 px-2.5 py-0.5 text-[10px] font-medium dark:text-slate-300">
          2 Solutions
        </span>
      </div>

      {/* Dual Sleek Launch Buttons */}
      <div className="grid gap-3 sm:grid-cols-2">
        {/* Button 1: Campus & Exam AI */}
        <a
          href="/demo/campus-ai"
          onClick={(e) => handleLinkClick(e, '/demo/campus-ai')}
          className="group relative flex items-center justify-between overflow-hidden rounded-xl border border-blue-200/80 bg-white shadow-sm hover:border-blue-400 hover:shadow-md dark:border-cyan-400/25 dark:bg-gradient-to-br dark:from-cyan-500/10 dark:via-slate-900/90 dark:to-indigo-500/10 p-3.5 transition-all duration-300 hover:-translate-y-0.5 dark:hover:border-cyan-400/70 dark:hover:shadow-[0_0_28px_-6px_rgba(34,211,238,0.45)]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-600 dark:border-cyan-400/30 dark:bg-cyan-500/15 dark:text-cyan-300 transition-transform duration-300 group-hover:scale-105">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] dark:text-white">
                Campus &amp; Exam AI
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-cyan-400 dark:shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
              </div>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                Parking • Whiteboard • Anti-Cheating
              </p>
            </div>
          </div>

          <ArrowUpRight className="h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>

        {/* Button 2: Chaki, Farm & Home AI */}
        <a
          href="/demo/farm-security"
          onClick={(e) => handleLinkClick(e, '/demo/farm-security')}
          className="group relative flex items-center justify-between overflow-hidden rounded-xl border border-emerald-200/80 bg-white shadow-sm hover:border-emerald-400 hover:shadow-md dark:border-emerald-400/25 dark:bg-gradient-to-br dark:from-emerald-500/10 dark:via-slate-900/90 dark:to-teal-500/10 p-3.5 transition-all duration-300 hover:-translate-y-0.5 dark:hover:border-emerald-400/70 dark:hover:shadow-[0_0_28px_-6px_rgba(52,211,153,0.45)]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300 transition-transform duration-300 group-hover:scale-105">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] dark:text-white">
                Chaki, Farm &amp; Home AI
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 dark:shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              </div>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                Noise-Filtered CCTV • Excel Logging
              </p>
            </div>
          </div>

          <ArrowUpRight className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  );
}
