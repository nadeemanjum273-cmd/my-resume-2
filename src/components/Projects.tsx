import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Calculator,
  ExternalLink,
  FileSearch,
  FileText,
  Github,
  GraduationCap,
  Languages,
  MessageSquareCode,
  PlayCircle,
  ShieldCheck,
  Video,
  Workflow,
} from "lucide-react";
import SurveillanceDemoDock from "./SurveillanceDemoDock";
import { ProjectCostCalculator } from "./ProjectCostCalculator";
import { handleSpotlightMove } from "../utils/spotlight";
import {
  PROJECTS_DATA,
  ProjectAccent,
  ProjectIconName,
  ProjectItem,
  ProjectKind,
  VISIBLE_PROJECT_COUNT,
} from "../data/projectsData";

export type ProjectDemoId = "campus-ai" | "farm-security";
export { VISIBLE_PROJECT_COUNT };

const ACCENT_CARD_STYLES: Record<
  ProjectAccent,
  { card: string; iconBox: string; arrow: string }
> = {
  cyan: {
    card: "bg-white border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] hover:border-blue-300 hover:shadow-[0_4px_12px_rgba(15,23,42,0.06),0_16px_32px_-12px_rgba(37,99,235,0.14)] dark:border-cyan-400/25 dark:bg-gradient-to-br dark:from-cyan-500/10 dark:via-slate-900/90 dark:to-indigo-500/10 dark:hover:border-cyan-400/70 dark:hover:shadow-[0_0_28px_-6px_rgba(34,211,238,0.45)]",
    iconBox: "border-blue-200 bg-blue-50 text-blue-600 dark:border-cyan-400/30 dark:bg-cyan-500/15 dark:text-cyan-300",
    arrow: "text-blue-600 dark:text-cyan-300",
  },
  emerald: {
    card: "bg-white border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] hover:border-emerald-300 hover:shadow-[0_4px_12px_rgba(15,23,42,0.06),0_16px_32px_-12px_rgba(16,185,129,0.14)] dark:border-emerald-400/25 dark:bg-gradient-to-br dark:from-emerald-500/10 dark:via-slate-900/90 dark:to-teal-500/10 dark:hover:border-emerald-400/70 dark:hover:shadow-[0_0_28px_-6px_rgba(52,211,153,0.45)]",
    iconBox: "border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300",
    arrow: "text-emerald-600 dark:text-emerald-300",
  },
  purple: {
    card: "bg-white border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] hover:border-indigo-300 hover:shadow-[0_4px_12px_rgba(15,23,42,0.06),0_16px_32px_-12px_rgba(79,70,229,0.14)] dark:border-purple-400/25 dark:bg-gradient-to-br dark:from-purple-500/10 dark:via-slate-900/90 dark:to-indigo-500/10 dark:hover:border-purple-400/70 dark:hover:shadow-[0_0_28px_-6px_rgba(168,85,247,0.45)]",
    iconBox: "border-indigo-200 bg-indigo-50 text-indigo-600 dark:border-purple-400/30 dark:bg-purple-500/15 dark:text-purple-300",
    arrow: "text-indigo-600 dark:text-purple-300",
  },
  sky: {
    card: "bg-white border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] hover:border-sky-300 hover:shadow-[0_4px_12px_rgba(15,23,42,0.06),0_16px_32px_-12px_rgba(14,165,233,0.14)] dark:border-sky-400/25 dark:bg-gradient-to-br dark:from-sky-500/10 dark:via-slate-900/90 dark:to-cyan-500/10 dark:hover:border-sky-400/70 dark:hover:shadow-[0_0_28px_-6px_rgba(56,189,248,0.45)]",
    iconBox: "border-sky-200 bg-sky-50 text-sky-600 dark:border-sky-400/30 dark:bg-sky-500/15 dark:text-sky-300",
    arrow: "text-sky-600 dark:text-sky-300",
  },
};

function getProjectIcon(iconName: ProjectIconName) {
  switch (iconName) {
    case "MessageSquareCode":
      return MessageSquareCode;
    case "Video":
      return Video;
    case "GraduationCap":
      return GraduationCap;
    case "ShieldCheck":
      return ShieldCheck;
    case "Bot":
      return Bot;
    case "FileSearch":
      return FileSearch;
    case "BarChart3":
      return BarChart3;
    default:
      return Workflow;
  }
}

const PROJECT_KIND_STYLES: Record<ProjectKind, string> = {
  "Client Build": "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/40",
  "Personal Project": "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-400/40",
  Demo: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/40",
};

type ModalTab = "overview" | "video" | "calculator";

function parseEmbedVideo(url: string): { kind: "iframe" | "video"; src: string } | null {
  const trimmed = url.trim();
  if (!trimmed) return null;

  // Direct MP4 / WebM
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { kind: "video", src: trimmed };
  }

  // YouTube watch, youtu.be, or embed
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch?.[1]) {
    return {
      kind: "iframe",
      src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`,
    };
  }

  // Google Drive preview
  const driveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveMatch?.[1]) {
    return {
      kind: "iframe",
      src: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  return { kind: "iframe", src: trimmed };
}

interface ProjectsProps {
  navigateTo?: (path: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ navigateTo }) => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalLang, setModalLang] = useState<"en" | "ur">("en");
  const [modalTab, setModalTab] = useState<ModalTab>("overview");

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setModalTab("overview");
  };

  const handleNavigate = (path: string) => {
    if (navigateTo) {
      navigateTo(path);
    } else {
      window.location.href = path;
    }
  };

  const handleDemoNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    handleNavigate(path);
  };

  const filterTabs = [
    { id: "all", label: "All Projects" },
    { id: "cctv", label: "CCTV & Dashboards" },
    { id: "agent", label: "AI Agents" },
    { id: "chatbot", label: "Chatbots" },
    { id: "automation", label: "Automations" },
    { id: "ml", label: "Machine Learning" },
  ].filter(
    (tab) =>
      tab.id === "all" ||
      PROJECTS_DATA.some((p) => p.categories.includes(tab.id))
  );

  const filtered = PROJECTS_DATA.filter(
    (p) => activeFilter === "all" || p.categories.includes(activeFilter)
  );

  const isUr = modalLang === "ur";
  const localized = selectedProject ? selectedProject[modalLang] : null;
  const embeddedVideo = selectedProject
    ? selectedProject.demoVideoEmbedUrl
      ? { kind: "iframe" as const, src: selectedProject.demoVideoEmbedUrl }
      : parseEmbedVideo(selectedProject.videoUrl)
    : null;
  const externalVideoUrl =
    selectedProject?.demoVideoUrl || selectedProject?.videoUrl || "";

  return (
    <section className="w-full flex flex-col gap-8" id="deployments">
      {/* Section Header with Title and Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#0F172A] dark:text-white tracking-tight">
          Selected Builds &amp; Case Studies
        </h2>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-sans dark:font-mono transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-[#0F172A] text-white font-semibold shadow-sm dark:bg-[#22d3ee] dark:text-[#080B11] dark:font-bold dark:shadow-[0_0_16px_rgba(34,211,238,0.35)]"
                    : "bg-white hover:bg-slate-100 text-[#475569] border border-slate-200 dark:bg-[#0B0F17] dark:hover:bg-white/10 dark:text-slate-300 dark:border-white/10"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured AI Smart Surveillance Showcase Card */}
      <div className="group/showcase relative overflow-hidden rounded-3xl bg-white border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] dark:bg-slate-900/60 dark:backdrop-blur-md dark:border-white/10 p-6 sm:p-8 transition-all duration-500 hover:border-blue-200 dark:hover:border-white/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 opacity-0 group-hover/showcase:opacity-100 transition-opacity duration-500 bg-[radial-gradient(650px_circle_at_25%_0%,rgba(37,99,235,0.05),transparent_55%),radial-gradient(650px_circle_at_85%_100%,rgba(16,185,129,0.05),transparent_55%)] dark:bg-[radial-gradient(650px_circle_at_25%_0%,rgba(34,211,238,0.14),transparent_55%),radial-gradient(650px_circle_at_85%_100%,rgba(52,211,153,0.14),transparent_55%)]"
        />

        <div className="relative z-10 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 dark:border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:border-cyan-400/35 dark:bg-cyan-500/10 dark:text-cyan-300">
                SAMPLE DEMOS
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#475569] dark:text-slate-300">
                <Video className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                Interactive Sample Demos &bull; Computer Vision Suite
              </span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-slate-400">
              CCTV AI &bull; CSV Export Preview
            </span>
          </div>

          <div className="flex flex-col gap-2 max-w-3xl">
            <h3 className="text-xl sm:text-2xl font-display font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              AI Smart Surveillance &amp; Automated Excel Logging
            </h3>
            <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed font-sans">
              Launch our interactive sample demos directly from the home screen—inspect sample detection logs, zone filters, noise filtering, and one-click CSV/Excel exports.
            </p>
          </div>

          <SurveillanceDemoDock onNavigate={handleNavigate} />
        </div>
      </div>

      {/* 2-Column Compact Horizontal Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((p) => {
          const Icon = getProjectIcon(p.iconName);
          const accentStyles = ACCENT_CARD_STYLES[p.accent];
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => openProjectModal(p)}
              onMouseMove={handleSpotlightMove}
              className={`spotlight-surface group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-0.5 ${accentStyles.card}`}
            >
              <div className="flex items-center gap-3.5 min-w-0 flex-1 relative z-10">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${accentStyles.iconBox}`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm sm:text-base font-semibold text-[#0F172A] group-hover:text-blue-700 dark:text-white dark:group-hover:text-cyan-200 truncate transition-colors">
                    {p.compactTitle}
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 truncate mt-0.5">
                    {p.compactSubtitle}
                  </p>
                </div>
              </div>

              <ArrowRight
                className={`relative z-10 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 ${accentStyles.arrow}`}
              />
            </button>
          );
        })}
      </div>

      {/* Project Details Modal (Portal above navbar) */}
      {selectedProject &&
        localized &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/40 dark:bg-black/75 backdrop-blur-sm animate-fade-in"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-2xl text-[#0F172A] dark:bg-[#0B0F17] dark:border-[#22d3ee]/40 dark:shadow-[0_0_50px_rgba(34,211,238,0.25)] dark:text-slate-100 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* 1. Header (shrink-0) */}
              <div className="shrink-0 flex items-start justify-between gap-3 px-6 pt-5 pb-4 border-b border-slate-200/80 dark:border-white/10 bg-[#F8FAFC] dark:bg-transparent">
                <div className="flex flex-col gap-2.5 min-w-0 flex-1">
                  {(selectedProject.statusBadge || selectedProject.projectType) && (
                    <div className="flex items-center gap-2 flex-wrap">
                      {selectedProject.statusBadge && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/40">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                          {isUr
                            ? selectedProject.statusBadgeUr || selectedProject.statusBadge
                            : selectedProject.statusBadge}
                        </span>
                      )}

                      {selectedProject.projectType && (
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${PROJECT_KIND_STYLES[selectedProject.projectType]}`}
                        >
                          {selectedProject.projectType}
                        </span>
                      )}
                    </div>
                  )}

                  <h3
                    dir={isUr ? "rtl" : "ltr"}
                    className={`text-xl sm:text-2xl font-display font-extrabold text-[#0F172A] dark:text-white tracking-tight break-words ${isUr ? "font-arabic" : ""}`}
                  >
                    {localized.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {/* EN / Urdu Language Switcher */}
                  <div
                    className="inline-flex items-center rounded-xl border border-slate-200 bg-white dark:border-white/15 dark:bg-[#080B11] p-0.5"
                    role="group"
                    aria-label="Language toggle"
                  >
                    <button
                      type="button"
                      onClick={() => setModalLang("en")}
                      className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold transition-all ${
                        modalLang === "en"
                          ? "bg-[#0F172A] text-white dark:bg-[#22d3ee] dark:text-[#080B11]"
                          : "text-[#475569] hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white"
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalLang("ur")}
                      className={`px-2.5 py-1 rounded-lg font-sans text-xs font-bold transition-all flex items-center gap-1 ${
                        modalLang === "ur"
                          ? "bg-[#0F172A] text-white dark:bg-[#22d3ee] dark:text-[#080B11]"
                          : "text-[#475569] hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white"
                      }`}
                    >
                      <Languages className="h-3 w-3" />
                      <span>اردو</span>
                    </button>
                  </div>

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-600 hover:text-[#0F172A] border border-slate-200 dark:bg-white/5 dark:hover:bg-white/10 dark:text-slate-300 dark:hover:text-white dark:border-white/10 transition-colors shrink-0"
                    aria-label="Close details"
                  >
                    <span className="material-symbols-outlined text-[20px] block">close</span>
                  </button>
                </div>
              </div>

              {/* 2. Tab Bar (shrink-0) */}
              <div
                dir={isUr ? "rtl" : "ltr"}
                className="shrink-0 px-6 py-3 border-b border-slate-200/80 dark:border-white/10 flex items-center gap-2 overflow-x-auto bg-[#F8FAFC] dark:bg-[#080B11]/40"
              >
                <button
                  type="button"
                  onClick={() => setModalTab("overview")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all whitespace-nowrap ${
                    modalTab === "overview"
                      ? "bg-blue-50 text-blue-700 border border-blue-200 dark:bg-[#22d3ee]/20 dark:text-[#22d3ee] dark:border-[#22d3ee]/50"
                      : "bg-white text-[#475569] border border-slate-200 hover:bg-slate-100 dark:bg-white/5 dark:text-slate-300 dark:border-white/10 dark:hover:bg-white/10"
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>{isUr ? "تفصیلات" : "Overview"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setModalTab("video")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all whitespace-nowrap ${
                    modalTab === "video"
                      ? "bg-blue-50 text-blue-700 border border-blue-200 dark:bg-[#22d3ee]/20 dark:text-[#22d3ee] dark:border-[#22d3ee]/50"
                      : "bg-white text-[#475569] border border-slate-200 hover:bg-slate-100 dark:bg-white/5 dark:text-slate-300 dark:border-white/10 dark:hover:bg-white/10"
                  }`}
                >
                  <PlayCircle className="h-3.5 w-3.5" />
                  <span>{isUr ? "ڈیمو ویڈیو" : "Demo Video"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setModalTab("calculator")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all whitespace-nowrap ${
                    modalTab === "calculator"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-400/50"
                      : "bg-white text-[#475569] border border-slate-200 hover:bg-slate-100 dark:bg-white/5 dark:text-slate-300 dark:border-white/10 dark:hover:bg-white/10"
                  }`}
                >
                  <Calculator className="h-3.5 w-3.5" />
                  <span>{isUr ? "لاگت کیلکولیٹر (PKR)" : "Cost Calculator"}</span>
                </button>
              </div>

              {/* 3. Scrollable Body (flex-1 min-h-0 overflow-y-auto) */}
              <div className="flex-1 min-h-0 overflow-y-auto px-6 py-5">
                {modalTab === "overview" && (
                  <div dir={isUr ? "rtl" : "ltr"} className={`flex flex-col gap-5 ${isUr ? "font-arabic" : ""}`}>
                    <div className="flex flex-col gap-2">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-[#22d3ee] font-bold">
                        {isUr ? "مسئلہ (The Problem)" : "The Problem"}
                      </h4>
                      <p className="text-[#475569] dark:text-slate-200 text-sm leading-relaxed break-words">
                        {localized.problem}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold">
                        {isUr ? "حل (The Solution)" : "The Solution"}
                      </h4>
                      <p className="text-[#475569] dark:text-slate-200 text-sm leading-relaxed break-words">
                        {localized.solution}
                      </p>
                    </div>

                    {/* Key Features */}
                    <div className="flex flex-col gap-2.5">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-[#22d3ee] font-bold">
                        {isUr ? "اہم خصوصیات (Key Features)" : "Key Features"}
                      </h4>
                      <div className="flex flex-col gap-2">
                        {localized.features.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#475569] dark:text-slate-300 break-words"
                          >
                            <span className="text-emerald-600 dark:text-emerald-400 text-sm mt-0.5 shrink-0">✦</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Key Result Badge (if present) */}
                    {selectedProject.keyResult && (
                      <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 dark:bg-[#080B11] dark:border-emerald-400/50 dark:shadow-[0_0_18px_rgba(52,211,153,0.15)] flex items-center gap-3">
                        <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-[22px] shrink-0">
                          check_circle
                        </span>
                        <div className="flex flex-col min-w-0">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-700/80 dark:text-slate-400">
                            {isUr ? "کلیدی نتیجہ" : "Key Result"}
                          </span>
                          <span className="text-emerald-700 dark:text-emerald-400 font-mono font-bold text-xs sm:text-sm break-words">
                            {isUr
                              ? selectedProject.keyResultUr ?? selectedProject.keyResult
                              : selectedProject.keyResult}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Tech Stack Chips */}
                    <div className="flex flex-col gap-2">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[#64748B] dark:text-slate-400 font-bold">
                        {isUr ? "ٹیکنالوجی اسٹیک (Tech Stack)" : "Tech Stack"}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.techStack.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-[#0F172A] dark:bg-[#080B11] dark:border-white/10 font-mono text-xs dark:text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {modalTab === "video" && (
                  <div dir={isUr ? "rtl" : "ltr"} className={`flex flex-col gap-3 ${isUr ? "font-arabic" : ""}`}>
                    {embeddedVideo ? (
                      <>
                        <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-black aspect-video w-full">
                          {embeddedVideo.kind === "video" ? (
                            <video
                              src={embeddedVideo.src}
                              controls
                              className="h-full w-full object-contain"
                            />
                          ) : (
                            <iframe
                              src={embeddedVideo.src}
                              title={`${localized.title} Demo Video`}
                              loading="lazy"
                              className="h-full w-full"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          )}
                        </div>
                        {externalVideoUrl && (
                          <div className="flex items-center justify-end">
                            <a
                              href={externalVideoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-600 hover:text-indigo-600 dark:text-[#22d3ee] dark:hover:text-[#38bdf8] transition-colors"
                            >
                              <span>{isUr ? "یوٹیوب پر کھولیں ↗" : "Open on YouTube ↗"}</span>
                            </a>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-blue-300 bg-slate-50 dark:border-cyan-400/35 dark:bg-[#080B11]/80 p-8 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-blue-600 dark:border-cyan-400/30 dark:bg-cyan-500/10 dark:text-cyan-300">
                          <PlayCircle className="h-6 w-6" />
                        </div>
                        <h4 className="font-display text-base font-bold text-[#0F172A] dark:text-white">
                          {isUr
                            ? "ویڈیو واک تھرو جلد شامل کی جائے گی"
                            : "Video Walkthrough Coming Soon"}
                        </h4>
                        <p className="max-w-md text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
                          {isUr
                            ? "اس پروجیکٹ کی ان لسٹڈ ڈیمو ویڈیو ابھی اپلوڈ کی جا رہی ہے۔ تب تک آپ نیچے موجود لائیو ڈیمو یا گٹ ہب سورس کوڈ چیک کر سکتے ہیں۔"
                            : "An unlisted walkthrough video for this build is being prepared. In the meantime, you can explore the live demo or source code below."}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {modalTab === "calculator" && (
                  <ProjectCostCalculator
                    projectTitle={selectedProject.compactTitle}
                    config={selectedProject.calculatorConfig}
                    lang={modalLang}
                    onRequestQuote={() => setSelectedProject(null)}
                  />
                )}
              </div>

              {/* 4. Footer Action Buttons (shrink-0) */}
              <div
                dir={isUr ? "rtl" : "ltr"}
                className={`shrink-0 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 px-6 py-4 border-t border-slate-200/80 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#080B11]/50 ${isUr ? "font-arabic" : ""}`}
              >
                {selectedProject.demoLinks?.map((link, idx) => {
                  const isPrimary = link.variant !== "secondary";
                  return (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        isPrimary
                          ? "w-full sm:w-auto flex-1 py-2.5 px-5 rounded-full bg-[#0F172A] hover:bg-indigo-600 text-white dark:bg-gradient-to-r dark:from-[#22d3ee] dark:to-[#38bdf8] dark:hover:from-[#38bdf8] dark:hover:to-[#22d3ee] dark:text-[#080B11] font-mono text-xs font-bold uppercase tracking-wider text-center transition-all shadow-sm dark:shadow-[0_0_20px_rgba(34,211,238,0.35)] flex items-center justify-center gap-2 whitespace-nowrap"
                          : "w-full sm:w-auto flex-1 py-2.5 px-5 rounded-full bg-white hover:bg-slate-100 text-[#0F172A] border border-slate-200 dark:bg-[#080B11] dark:hover:bg-white/10 dark:text-[#22d3ee] dark:border-[#22d3ee]/40 font-mono text-xs font-bold uppercase tracking-wider text-center transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                      }
                    >
                      <span>{isUr ? link.labelUr ?? link.label : link.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  );
                })}

                {!selectedProject.demoLinks?.length && selectedProject.liveDemoUrl && (
                  <a
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex-1 py-2.5 px-5 rounded-full bg-[#0F172A] hover:bg-indigo-600 text-white dark:bg-gradient-to-r dark:from-[#22d3ee] dark:to-[#38bdf8] dark:hover:from-[#38bdf8] dark:hover:to-[#22d3ee] dark:text-[#080B11] font-mono text-xs font-bold uppercase tracking-wider text-center transition-all shadow-sm dark:shadow-[0_0_20px_rgba(34,211,238,0.35)] flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <span>{isUr ? "لائیو ڈیمو کھولیں" : "Launch Live Demo"}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                )}

                {embeddedVideo && (
                  <button
                    type="button"
                    onClick={() =>
                      setModalTab((prev) => (prev === "video" ? "overview" : "video"))
                    }
                    className={`w-full sm:w-auto px-5 py-2.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider text-center transition-all flex items-center justify-center gap-2 whitespace-nowrap border ${
                      modalTab === "video"
                        ? "bg-blue-600 text-white border-blue-600 dark:bg-[#22d3ee] dark:text-[#080B11] dark:border-[#22d3ee]"
                        : "bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200 dark:bg-[#22d3ee]/15 dark:hover:bg-[#22d3ee]/25 dark:text-[#22d3ee] dark:border-[#22d3ee]/40"
                    }`}
                  >
                    <PlayCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{isUr ? "ڈیمو ویڈیو دیکھیں" : "Watch Demo Video"}</span>
                  </button>
                )}

                {selectedProject.demoPath && (
                  <a
                    href={selectedProject.demoPath}
                    onClick={(e) => {
                      const demoPath = selectedProject.demoPath!;
                      setSelectedProject(null);
                      handleDemoNavigation(e, demoPath);
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/15 dark:hover:bg-emerald-500/25 dark:text-emerald-400 dark:border-emerald-400/50 font-mono text-xs font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[16px]">play_circle</span>
                    <span>{isUr ? "انٹرایکٹو سیمپل ڈیمو" : "Interactive Sample Demo"}</span>
                    <span>&rarr;</span>
                  </a>
                )}

                {/* GitHub Source Link on EVERY project */}
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-white hover:bg-slate-100 text-[#0F172A] border border-slate-200 dark:bg-[#080B11] dark:hover:bg-white/10 dark:text-[#22d3ee] dark:border-[#22d3ee]/40 font-mono text-xs font-bold transition-all flex items-center justify-center gap-2"
                >
                  <Github className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {isUr
                      ? "سورس کوڈ (GitHub)"
                      : selectedProject.githubLabel ?? "View Source Code"}
                  </span>
                </a>

                <a
                  href="#demo-form"
                  onClick={() => setSelectedProject(null)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 dark:bg-[#080B11] dark:hover:bg-white/10 dark:text-emerald-300 dark:border-emerald-400/40 font-mono text-xs font-bold uppercase tracking-wider text-center transition-all flex items-center justify-center gap-2"
                >
                  <span>
                    {isUr
                      ? "کسٹم سیٹ اپ کی درخواست"
                      : selectedProject.ctaLabel ?? "Request Custom Setup"}
                  </span>
                  <span>&rarr;</span>
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
