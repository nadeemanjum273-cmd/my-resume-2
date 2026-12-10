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
    card: "border-cyan-400/25 bg-gradient-to-br from-cyan-500/10 via-slate-900/90 to-indigo-500/10 hover:border-cyan-400/70 hover:shadow-[0_0_28px_-6px_rgba(34,211,238,0.45)]",
    iconBox: "border-cyan-400/30 bg-cyan-500/15 text-cyan-300",
    arrow: "text-cyan-300",
  },
  emerald: {
    card: "border-emerald-400/25 bg-gradient-to-br from-emerald-500/10 via-slate-900/90 to-teal-500/10 hover:border-emerald-400/70 hover:shadow-[0_0_28px_-6px_rgba(52,211,153,0.45)]",
    iconBox: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
    arrow: "text-emerald-300",
  },
  purple: {
    card: "border-purple-400/25 bg-gradient-to-br from-purple-500/10 via-slate-900/90 to-indigo-500/10 hover:border-purple-400/70 hover:shadow-[0_0_28px_-6px_rgba(168,85,247,0.45)]",
    iconBox: "border-purple-400/30 bg-purple-500/15 text-purple-300",
    arrow: "text-purple-300",
  },
  sky: {
    card: "border-sky-400/25 bg-gradient-to-br from-sky-500/10 via-slate-900/90 to-cyan-500/10 hover:border-sky-400/70 hover:shadow-[0_0_28px_-6px_rgba(56,189,248,0.45)]",
    iconBox: "border-sky-400/30 bg-sky-500/15 text-sky-300",
    arrow: "text-sky-300",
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
  "Client Build": "bg-emerald-500/15 text-emerald-300 border-emerald-400/40",
  "Personal Project": "bg-purple-500/15 text-purple-300 border-purple-400/40",
  Demo: "bg-amber-500/15 text-amber-300 border-amber-400/40",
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
  const embeddedVideo = selectedProject ? parseEmbedVideo(selectedProject.videoUrl) : null;

  return (
    <section className="w-full flex flex-col gap-8" id="deployments">
      {/* Section Header with Title and Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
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
                className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-[#22d3ee] text-[#080B11] font-bold shadow-[0_0_16px_rgba(34,211,238,0.35)]"
                    : "bg-[#0B0F17] hover:bg-white/10 text-slate-300 border border-white/10"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured AI Smart Surveillance Showcase Card */}
      <div className="group/showcase relative overflow-hidden rounded-3xl bg-slate-900/60 backdrop-blur-md border border-white/10 p-6 sm:p-8 transition-all duration-500 hover:border-white/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 opacity-0 group-hover/showcase:opacity-100 transition-opacity duration-500 bg-[radial-gradient(650px_circle_at_25%_0%,rgba(34,211,238,0.14),transparent_55%),radial-gradient(650px_circle_at_85%_100%,rgba(52,211,153,0.14),transparent_55%)]"
        />

        <div className="relative z-10 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                SAMPLE DEMOS
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                <Video className="h-3.5 w-3.5 text-cyan-400" />
                Interactive Sample Demos &bull; Computer Vision Suite
              </span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              CCTV AI &bull; CSV Export Preview
            </span>
          </div>

          <div className="flex flex-col gap-2 max-w-3xl">
            <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white tracking-tight">
              AI Smart Surveillance &amp; Automated Excel Logging
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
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
              className={`group relative flex items-center justify-between gap-4 overflow-hidden rounded-xl border p-4 text-left transition-all duration-300 hover:-translate-y-0.5 ${accentStyles.card}`}
            >
              <div className="flex items-center gap-3.5 min-w-0 flex-1">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-105 ${accentStyles.iconBox}`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm sm:text-base font-semibold text-white truncate group-hover:text-cyan-200 transition-colors">
                    {p.compactTitle}
                  </h3>
                  <p className="text-xs text-slate-400 truncate mt-0.5">
                    {p.compactSubtitle}
                  </p>
                </div>
              </div>

              <ArrowRight
                className={`h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 ${accentStyles.arrow}`}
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
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm animate-fade-in"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden rounded-2xl bg-[#0B0F17] border border-[#22d3ee]/40 shadow-[0_0_50px_rgba(34,211,238,0.25)] relative text-slate-100"
              onClick={(e) => e.stopPropagation()}
            >
              {/* 1. Header (shrink-0) */}
              <div className="shrink-0 flex items-start justify-between gap-3 px-6 pt-5 pb-4 border-b border-white/10">
                <div className="flex flex-col gap-2.5 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/40">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {isUr
                        ? selectedProject.statusBadgeUr ?? selectedProject.statusBadge
                        : selectedProject.statusBadge}
                    </span>

                    {selectedProject.projectType && (
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${PROJECT_KIND_STYLES[selectedProject.projectType]}`}
                      >
                        {selectedProject.projectType}
                      </span>
                    )}
                  </div>

                  <h3
                    dir={isUr ? "rtl" : "ltr"}
                    className="text-xl sm:text-2xl font-display font-extrabold text-white tracking-tight break-words"
                  >
                    {localized.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {/* EN / Urdu Language Switcher */}
                  <div
                    className="inline-flex items-center rounded-xl border border-white/15 bg-[#080B11] p-0.5"
                    role="group"
                    aria-label="Language toggle"
                  >
                    <button
                      type="button"
                      onClick={() => setModalLang("en")}
                      className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold transition-all ${
                        modalLang === "en"
                          ? "bg-[#22d3ee] text-[#080B11]"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalLang("ur")}
                      className={`px-2.5 py-1 rounded-lg font-sans text-xs font-bold transition-all flex items-center gap-1 ${
                        modalLang === "ur"
                          ? "bg-[#22d3ee] text-[#080B11]"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      <Languages className="h-3 w-3" />
                      <span>اردو</span>
                    </button>
                  </div>

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors shrink-0"
                    aria-label="Close details"
                  >
                    <span className="material-symbols-outlined text-[20px] block">close</span>
                  </button>
                </div>
              </div>

              {/* 2. Tab Bar (shrink-0) */}
              <div
                dir={isUr ? "rtl" : "ltr"}
                className="shrink-0 px-6 py-3 border-b border-white/10 flex items-center gap-2 overflow-x-auto bg-[#080B11]/40"
              >
                <button
                  type="button"
                  onClick={() => setModalTab("overview")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all whitespace-nowrap ${
                    modalTab === "overview"
                      ? "bg-[#22d3ee]/20 text-[#22d3ee] border border-[#22d3ee]/50"
                      : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10"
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
                      ? "bg-[#22d3ee]/20 text-[#22d3ee] border border-[#22d3ee]/50"
                      : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10"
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
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/50"
                      : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10"
                  }`}
                >
                  <Calculator className="h-3.5 w-3.5" />
                  <span>{isUr ? "لاگت کیلکولیٹر (PKR)" : "Cost Calculator"}</span>
                </button>
              </div>

              {/* 3. Scrollable Body (flex-1 min-h-0 overflow-y-auto) */}
              <div className="flex-1 min-h-0 overflow-y-auto px-6 py-5">
                {modalTab === "overview" && (
                  <div dir={isUr ? "rtl" : "ltr"} className="flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[#22d3ee] font-bold">
                        {isUr ? "مسئلہ (The Problem)" : "The Problem"}
                      </h4>
                      <p className="text-slate-200 text-sm leading-relaxed font-sans break-words">
                        {localized.problem}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-bold">
                        {isUr ? "حل (The Solution)" : "The Solution"}
                      </h4>
                      <p className="text-slate-200 text-sm leading-relaxed font-sans break-words">
                        {localized.solution}
                      </p>
                    </div>

                    {/* Key Features */}
                    <div className="flex flex-col gap-2.5">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[#22d3ee] font-bold">
                        {isUr ? "اہم خصوصیات (Key Features)" : "Key Features"}
                      </h4>
                      <div className="flex flex-col gap-2">
                        {localized.features.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 break-words"
                          >
                            <span className="text-emerald-400 text-sm mt-0.5 shrink-0">✦</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Key Result Badge (if present) */}
                    {selectedProject.keyResult && (
                      <div className="p-3.5 rounded-2xl bg-[#080B11] border border-emerald-400/50 shadow-[0_0_18px_rgba(52,211,153,0.15)] flex items-center gap-3">
                        <span className="material-symbols-outlined text-emerald-400 text-[22px] shrink-0">
                          check_circle
                        </span>
                        <div className="flex flex-col min-w-0">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                            {isUr ? "کلیدی نتیجہ" : "Key Result"}
                          </span>
                          <span className="text-emerald-400 font-mono font-bold text-xs sm:text-sm break-words">
                            {isUr
                              ? selectedProject.keyResultUr ?? selectedProject.keyResult
                              : selectedProject.keyResult}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Tech Stack Chips (ONLY shown once here inside Overview tab) */}
                    <div className="flex flex-col gap-2">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 font-bold">
                        {isUr ? "ٹیکنالوجی اسٹیک (Tech Stack)" : "Tech Stack"}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.techStack.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 rounded-lg bg-[#080B11] border border-white/10 font-mono text-xs text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {modalTab === "video" && (
                  <div dir={isUr ? "rtl" : "ltr"} className="flex flex-col gap-4">
                    {embeddedVideo ? (
                      <div className="overflow-hidden rounded-2xl border border-white/10 bg-black aspect-video">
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
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-cyan-400/35 bg-[#080B11]/80 p-8 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                          <PlayCircle className="h-6 w-6" />
                        </div>
                        <h4 className="font-display text-base font-bold text-white">
                          {isUr
                            ? "ویڈیو واک تھرو جلد شامل کی جائے گی"
                            : "Video Walkthrough Coming Soon"}
                        </h4>
                        <p className="max-w-md text-xs sm:text-sm text-slate-400 leading-relaxed">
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
              <div className="shrink-0 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 px-6 py-4 border-t border-white/10 bg-[#080B11]/50">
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
                          ? "w-full sm:w-auto flex-1 py-2.5 px-5 rounded-full bg-gradient-to-r from-[#22d3ee] to-[#38bdf8] hover:from-[#38bdf8] hover:to-[#22d3ee] text-[#080B11] font-mono text-xs font-bold uppercase tracking-wider text-center transition-all shadow-[0_0_20px_rgba(34,211,238,0.35)] flex items-center justify-center gap-2"
                          : "w-full sm:w-auto flex-1 py-2.5 px-5 rounded-full bg-[#080B11] hover:bg-white/10 text-[#22d3ee] border border-[#22d3ee]/40 font-mono text-xs font-bold uppercase tracking-wider text-center transition-all flex items-center justify-center gap-2"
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
                    className="w-full sm:w-auto flex-1 py-2.5 px-5 rounded-full bg-gradient-to-r from-[#22d3ee] to-[#38bdf8] hover:from-[#38bdf8] hover:to-[#22d3ee] text-[#080B11] font-mono text-xs font-bold uppercase tracking-wider text-center transition-all shadow-[0_0_20px_rgba(34,211,238,0.35)] flex items-center justify-center gap-2"
                  >
                    <span>{isUr ? "لائیو ڈیمو کھولیں" : "Launch Live Demo"}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                )}

                {selectedProject.demoPath && (
                  <a
                    href={selectedProject.demoPath}
                    onClick={(e) => {
                      const demoPath = selectedProject.demoPath!;
                      setSelectedProject(null);
                      handleDemoNavigation(e, demoPath);
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-400/50 font-mono text-xs font-bold transition-all flex items-center justify-center gap-2"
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
                  className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#080B11] hover:bg-white/10 text-[#22d3ee] border border-[#22d3ee]/40 font-mono text-xs font-bold transition-all flex items-center justify-center gap-2"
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
                  className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#080B11] hover:bg-white/10 text-emerald-300 border border-emerald-400/40 font-mono text-xs font-bold uppercase tracking-wider text-center transition-all flex items-center justify-center gap-2"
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
