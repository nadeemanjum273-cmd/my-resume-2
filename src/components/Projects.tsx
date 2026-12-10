import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Bot,
  ExternalLink,
  FileSearch,
  GraduationCap,
  MessageSquareCode,
  ShieldCheck,
  Video,
  Workflow,
} from "lucide-react";
import SurveillanceDemoDock from "./SurveillanceDemoDock";

export type ProjectDemoId = "campus-ai" | "farm-security";
export type ProjectKind = "Client Build" | "Personal Project" | "Demo";

type ProjectAccent = "cyan" | "emerald" | "purple" | "sky";

export interface ProjectDemoLink {
  label: string;
  url: string;
  variant?: "primary" | "secondary";
}

interface Project {
  id: string;
  projectType?: ProjectKind;
  statusBadge?: string;
  hidden?: boolean;
  category: string[];
  categoryTags?: string[];
  tag: string;
  type: string;
  title: string;
  modalTitle?: string;
  compactSubtitle: string;
  accent: ProjectAccent;
  description: string;
  keyResult?: string;
  stack: string;
  fullOverview?: string;
  problem?: string;
  solution?: string;
  deliverables?: string[];
  features?: string[];
  techTags: string[];
  githubUrl?: string;
  githubLabel?: string;
  demoPath?: string;
  demoLinks?: ProjectDemoLink[];
  ctaLabel?: string;
}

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

function getProjectIcon(id: string) {
  switch (id) {
    case "applymaster-automation":
      return MessageSquareCode;
    case "multi-branch-cctv-command-center":
      return Video;
    case "eduguard-campus-ai":
      return GraduationCap;
    case "farm-security-ai":
      return ShieldCheck;
    case "mind-dreams":
      return Bot;
    case "doc-rag":
      return FileSearch;
    case "churn-scoring":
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

interface ProjectsProps {
  navigateTo?: (path: string) => void;
}

export const PROJECTS: Project[] = [
    {
      id: "applymaster-automation",
      statusBadge: "Live Working MVP",
      category: ["agent", "chatbot", "automation"],
      categoryTags: [
        "AI Automation",
        "RAG Chatbot",
        "Python FastAPI",
        "Google Gemini",
        "Google Sheets CRM",
        "Multimodal AI",
      ],
      tag: "Multimodal RAG + Sheets CRM",
      type: "AI AUTOMATION / RAG",
      title: "ApplyMaster — 24/7 AI Digital Assistant",
      modalTitle: "ApplyMaster — 24/7 AI Digital Assistant for Job & Admission Centers",
      compactSubtitle: "Urdu/English RAG • Voice & Ad Image AI • Sheets CRM",
      accent: "cyan",
      description:
        "Multimodal, RAG-powered AI assistant for job-apply and educational facilitation centers supporting Urdu, Roman Urdu, English, voice notes, job-ad image reading, and Google Sheets CRM sync.",
      stack: "Python • FastAPI • Google Gemini...",
      problem:
        "Local online job-apply centers, composing shops, and educational facilitation centers receive hundreds of repetitive daily student inquiries about job eligibility, deadlines, fees, and required documents—draining staff time and lowering business efficiency.",
      solution:
        "Built a multimodal, RAG-powered AI assistant that replies instantly in Urdu, Roman Urdu, and English, reads student voice notes and job advertisement images, calculates government and service fees, and saves serious applicants' details and documents directly into a Google Sheets CRM.",
      features: [
        "Real-time Google Sheets knowledge base and lead-capture sync.",
        "Multimodal AI supporting voice note audio and job-ad image reading.",
        "Customer self-service web chat and document upload portal.",
        "Central Ads Feed and automated 9:00 PM daily business summary report.",
      ],
      techTags: [
        "Python",
        "FastAPI",
        "Google Gemini Flash API",
        "Google Sheets & Drive API",
        "HTML/Tailwind CSS",
        "Render Cloud Hosting",
      ],
      demoLinks: [
        {
          label: "Live Customer Portal",
          url: "https://applymaster-web.onrender.com/chat",
          variant: "primary",
        },
        {
          label: "Live Admin & CRM Demo",
          url: "https://applymaster-web.onrender.com/demo",
          variant: "secondary",
        },
      ],
    },
    {
      id: "multi-branch-cctv-command-center",
      statusBadge: "Live Working Demo / Interactive Prototype",
      category: ["cctv", "automation"],
      categoryTags: [
        "CCTV Surveillance",
        "Custom Dashboards",
        "Next.js",
        "MediaMTX",
        "RTSP / WebRTC",
        "Tailscale VPN",
      ],
      tag: "Edge-to-Dashboard CCTV Command Center",
      type: "CCTV SURVEILLANCE & CUSTOM DASHBOARDS",
      title: "Multi-Branch Retail CCTV Command Center (NADEEM AI)",
      modalTitle:
        "Multi-Branch Retail CCTV Command Center — Simulated RTSP Prototype (NADEEM AI)",
      compactSubtitle: "5-Branch 4×4 Grid • Substream RTSP/WebRTC • 4K LCD Mode",
      accent: "sky",
      description:
        "Centralized web and 4K LCD surveillance dashboard designed for multi-branch retail businesses (e.g., 64–80 Hikvision cameras across 5 sweet shops) unifying existing DVRs and local PCs into a single interface. Runs on simulated RTSP feeds as an interactive prototype.",
      stack: "Next.js • TypeScript • MediaMTX • FFmpeg...",
      problem:
        "Multi-branch retail businesses face major operational friction when monitoring separate DVRs per shop, streaming dozens of live cameras simultaneously over limited store internet bandwidth, and quickly spotting offline or disconnected cameras.",
      solution:
        "Built a lightweight Next.js dashboard powered by an Edge-to-Dashboard architecture (MediaMTX + FFmpeg + RTSP Substreams + Tailscale VPN) that delivers a low-bandwidth 4×4 16-camera grid, instant branch switching, and a click-to-zoom focus view. This live Vercel deployment operates as an interactive prototype on simulated RTSP feeds.",
      features: [
        "5-Branch Navigation: 16-camera live demo grids on the first two branches, with DVR/RTSP connection setup ready for remaining branches.",
        "Responsive Grid Switcher (4×4, 3×3, 2×2) and 1-click 4K LCD Fullscreen mode.",
        "Click-to-Zoom Focus Modal with 1080p Main Stream preview and instant PNG Snapshot download.",
        "Real-Time Camera Health Monitoring featuring a simulated Offline Alert & Reconnect workflow.",
        "Phase 2 Ready architecture prepared for future YOLOv8 counter analytics and AI chatbot integration.",
      ],
      techTags: [
        "Next.js (App Router)",
        "TypeScript",
        "Tailwind CSS",
        "MediaMTX",
        "FFmpeg",
        "Hikvision RTSP / WebRTC",
        "Tailscale VPN",
        "Vercel",
      ],
      githubUrl: "https://github.com/nadeemanjum273-cmd/Multi-Branch-camera-Dashboard",
      githubLabel: "View Source Code",
      ctaLabel: "Request Custom Setup",
      demoLinks: [
        {
          label: "Launch Live Demo",
          url: "https://multi-branch-camera-dashboard.vercel.app/",
          variant: "primary",
        },
      ],
    },
    {
      id: "eduguard-campus-ai",
      projectType: "Client Build",
      category: ["cctv", "agent", "ml", "automation"],
      tag: "CCTV AI + Excel & Supabase Sync",
      type: "COMPUTER VISION",
      title: "EduGuard AI: Smart Campus & Exam Surveillance",
      compactSubtitle: "Parking • Whiteboard • Anti-Cheating",
      accent: "cyan",
      description:
        "Transforms campus CCTV cameras into an automated intelligence suite covering Parking Detection, Classroom Whiteboard Tracking, and Exam Hall Anti-Cheating Excel logs.",
      keyResult: "Key Result: Automated gate, classroom & exam Excel logging",
      stack: "Computer Vision • Supabase...",
      fullOverview:
        "Smart campus and exam surveillance platform built for universities, colleges, and schools. Connects to existing IP/CCTV feeds to automate gate parking logs, student attendance and teacher whiteboard tracking, and exam hall monitoring synced directly to Excel and Supabase.",
      deliverables: [
        "Smart Parking Detection logging vehicle entries, exits, and unauthorized parking at campus gates",
        "Classroom & Whiteboard AI tracking automated student attendance and teacher lecture activity",
        "Exam Hall Anti-Cheating detection flagging suspicious head-turns and paper sharing with alerts",
        "Automated CSV/Excel and Supabase database synchronization with searchable zone log explorer",
      ],
      techTags: ["Computer Vision", "React", "TypeScript", "Supabase", "Excel / CSV Sync", "CCTV IP Feeds"],
      demoPath: "/demo/campus-ai",
    },
    {
      id: "farm-security-ai",
      projectType: "Client Build",
      category: ["cctv", "agent", "ml", "automation"],
      tag: "Noise-Filtered CCTV + Excel Sync",
      type: "COMPUTER VISION",
      title: "Smart Commercial, Home & Animal Farm AI Security",
      compactSubtitle: "Noise-Filtered CCTV • Excel Logging",
      accent: "emerald",
      description:
        "Logs Chaki gate unloading (Gattu), animal carts, livestock zones, and home gate entries into Excel while filtering out insects, spiders, leaves, birds, and stray cats.",
      keyResult: "Key Result: Filtered gate, farm & home activity synced to Excel",
      stack: "Computer Vision • Excel Sync...",
      fullOverview:
        "Computer vision security suite engineered for rural, commercial, and residential sites including flour mills (Chaki), animal farms, and private homes. Filters out insects, spiders, wind-blown foliage, birds, and stray cats while logging gate and livestock events directly to Excel.",
      deliverables: [
        "Commercial Chaki Gate tracking for flour sack unloading (Gattu) and animal cart arrivals",
        "Animal Farm zone monitoring for cattle/livestock movement and caretaker shed entry rules",
        "Noise-rejection filter ignoring insects, spiders on camera lenses, moving leaves, and stray animals",
        "Excel (.CSV) log explorer split across Chaki Gate, Animal Farm, and Home Entrance zones",
      ],
      techTags: ["Computer Vision", "False-Alarm Filtering", "React", "TypeScript", "Excel / CSV Sync", "CCTV IP Feeds"],
      demoPath: "/demo/farm-security",
    },
    {
      id: "mind-dreams",
      projectType: "Personal Project",
      category: ["agent", "chatbot"],
      tag: "Gemini + Google Sheets Sync",
      type: "CHATBOT",
      title: "Mind_Dreams AI Customer Support",
      compactSubtitle: "24/7 Chatbot • Gemini • 3-Way Sheets Sync",
      accent: "sky",
      description:
        "Personal project: 24/7 AI customer support chatbot built with Google Gemini, Next.js 14, and 3-way Google Sheets sync for orders, refund eligibility, and payout logging.",
      keyResult: "Key Result: Policy-grounded Gemini chatbot with 3-way Sheets sync",
      stack: "Next.js 14 • Google Gemi...",
      fullOverview:
        "Personal project: 24/7 AI customer support chatbot built with Google Gemini and Next.js 14. Indexes company policies and runs 3-way Google Sheets synchronization for order status lookups, refund policy eligibility checks, and payout logging.",
      deliverables: [
        "Google Gemini API with contextual prompt grounding and business policy rules",
        "3-way Google Sheets database synchronization reducing recurring third-party SaaS costs",
        "Policy lookup engine matching shipping terms and return FAQs",
        "Human escalation triggers for edge cases requiring staff intervention",
      ],
      techTags: ["Next.js 14", "Google Gemini API", "Google Sheets API", "Tailwind CSS", "Framer Motion"],
      githubUrl: "https://github.com/nadeemanjum273-cmd/Mind_Dream-Agent",
    },
    {
      id: "omnilead",
      hidden: true,
      category: ["chatbot", "automation"],
      tag: "Voiceflow + WhatsApp Cloud API",
      type: "CHATBOT",
      title: "OmniLead 24/7 AI Concierge",
      compactSubtitle: "Voiceflow • WhatsApp Cloud • Calendar Booking",
      accent: "cyan",
      description:
        "Trained on business FAQs and calendars to qualify incoming leads and schedule consultations after hours.",
      keyResult: "Key Result: 24/7 Voiceflow + WhatsApp lead & booking flow",
      stack: "Voiceflow • OpenAI GPT-4...",
      fullOverview:
        "Omnichannel lead qualification chatbot prototype spanning web widgets and the WhatsApp Cloud API. Engages inbound traffic after hours, qualifies prospect budgets and project timelines, and syncs bookings into Google Calendar.",
      deliverables: [
        "Meta WhatsApp Business Cloud API webhook integration with automated response dispatch",
        "Conversational qualification funnel capturing budget, urgency, and bottleneck details",
        "Two-way Google Calendar integration with meeting confirmations and reminder triggers",
        "Instant alert dispatch to sales teams via Telegram and Slack webhooks",
      ],
      techTags: ["Voiceflow", "WhatsApp Cloud API", "OpenAI GPT-4o", "Google Calendar API", "Webhooks"],
    },
    {
      id: "lead-routing",
      hidden: true,
      category: ["automation"],
      tag: "n8n Webhook Pipeline",
      type: "AUTOMATION",
      title: "Lead Routing Automation Suite",
      compactSubtitle: "n8n Webhooks • Intent Scoring • CRM Sync",
      accent: "purple",
      description:
        "Captures ad leads via webhooks, runs GPT intent scoring, syncs to Google Sheets, and dispatches Slack/WhatsApp alerts.",
      keyResult: "Key Result: Automated webhook scoring, dedupe & CRM sync",
      stack: "n8n • Webhooks...",
      fullOverview:
        "Event-driven n8n automation workflow capturing inbound ad leads from Meta, Google Ads, and custom webhooks. Executes GPT intent scoring, deduplicates records, and routes leads to CRM tables and sales channels.",
      deliverables: [
        "Self-hosted n8n workflow architecture avoiding per-execution SaaS markups",
        "Webhook ingress validation with retry logic and dead-letter error handling",
        "GPT-powered intent grading sorting prospects into warm, hot, and nurture sequences",
        "Bidirectional sync to Google Sheets and CRM databases with instant Slack pings",
      ],
      techTags: ["n8n Workflows", "REST Webhooks", "Google Sheets API", "Slack Webhooks", "PostgreSQL"],
    },
    {
      id: "store-support",
      hidden: true,
      category: ["agent"],
      tag: "ReAct Multi-Step Loop + LangChain",
      type: "AGENT",
      title: "Autonomous Store Support Agent",
      compactSubtitle: "Shopify GraphQL • LangChain • Return Checks",
      accent: "sky",
      description:
        "Automates shipping tracking and return ticket checks via Shopify API with policy rule verification.",
      keyResult: "Key Result: Multi-step LangChain agent for Shopify ticket checks",
      stack: "Python • LangChain • Shopify...",
      fullOverview:
        "Ecommerce support agent built on a multi-step ReAct (Reasoning + Acting) loop. Interfaces with Shopify Admin REST & GraphQL APIs to look up order tracking, validate return eligibility windows, and draft return responses.",
      deliverables: [
        "LangChain ReAct agent supporting multi-step API tool selection and execution",
        "Shopify fulfillment, inventory, and order status lookups via GraphQL",
        "Automated refund eligibility validation against purchase timestamps and policy rules",
        "Structured audit trails logged for store admin review",
      ],
      techTags: ["Python", "LangChain", "Shopify GraphQL API", "FastAPI", "Docker"],
    },
    {
      id: "doc-rag",
      projectType: "Personal Project",
      category: ["agent", "ml"],
      tag: "ChromaDB + Google Gemini",
      type: "AGENT / RAG",
      title: "Document Intelligence RAG Engine",
      compactSubtitle: "PDF/Docx Q&A • ChromaDB • Grounded AI",
      accent: "purple",
      description:
        "Indexes store policies, product spreadsheets, and documents (.txt, .xlsx, .docx) into ChromaDB for grounded Google Gemini Q&A.",
      keyResult: "Key Result: ChromaDB retrieval across policy & catalog docs",
      stack: "Streamlit • ChromaDB • Gemini...",
      fullOverview:
        "Personal project built with Streamlit, Google Gemini, ChromaDB, and LangChain Core. Ingests structured and text policy/catalog files (.txt, .xlsx, .docx) into a persistent ChromaDB store for grounded product and policy responses.",
      deliverables: [
        "Persistent ChromaDB store managed via langchain-chroma and langchain-core",
        "Multi-format catalog and policy ingestion with Pandas, openpyxl, and docx2txt",
        "Google Gemini inference with automatic fallback models and retry handling",
        "Streamlit chat interface grounded in catalog and store policy context",
      ],
      techTags: ["Streamlit", "Google Gemini", "ChromaDB", "LangChain Core", "Pandas", "openpyxl", "docx2txt"],
    },
    {
      id: "churn-scoring",
      projectType: "Personal Project",
      category: ["ml"],
      tag: "Decision Trees & KNN Classifier",
      type: "MACHINE LEARNING",
      title: "Customer Churn & Lead Scoring Portal",
      compactSubtitle: "ML Churn Prediction • 89.4% Precision",
      accent: "emerald",
      description:
        "Analyzes usage telemetry to flag customer churn risk patterns using ROC-AUC evaluated classification models.",
      keyResult: "Measured on test data: 89.4% precision",
      stack: "Python • Scikit-Learn • Streamlit...",
      fullOverview:
        "Predictive machine learning pipeline integrated with a responsive Streamlit analytics dashboard. Trained on multi-feature customer telemetry including login frequency, seat utilization decay, support ticket escalation rates, and billing cycles to flag at-risk accounts.",
      deliverables: [
        "Trained supervised Decision Tree and KNN Classification models (measured on test data: 89.4% precision)",
        "Automated data preprocessing, outlier clipping, and missing telemetry imputation pipelines",
        "Interactive feature importance charts highlighting leading indicators of account churn",
        "Automated export workflow pushing prioritized accounts to customer success sheets",
      ],
      techTags: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Streamlit", "Matplotlib", "ROC-AUC Validation"],
    },
];

export const VISIBLE_PROJECT_COUNT = PROJECTS.filter((p) => !p.hidden).length;

export const Projects: React.FC<ProjectsProps> = ({ navigateTo }) => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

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
  ];

  const filtered = PROJECTS.filter(
    (p) => !p.hidden && (activeFilter === "all" || p.category.includes(activeFilter))
  );

  return (
    <section className="w-full flex flex-col gap-8" id="deployments">
      {/* Section Header with Title and Filter Tabs: Exact Match to Screenshot 5 */}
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
        {/* Soft Ambient Gradient Glow on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 opacity-0 group-hover/showcase:opacity-100 transition-opacity duration-500 bg-[radial-gradient(650px_circle_at_25%_0%,rgba(34,211,238,0.14),transparent_55%),radial-gradient(650px_circle_at_85%_100%,rgba(52,211,153,0.14),transparent_55%)]"
        />

        <div className="relative z-10 flex flex-col gap-6">
          {/* Sleek Sample Interactive Demos Label Bar */}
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

          {/* Dual Sleek Interactive Demo Launch Dock */}
          <SurveillanceDemoDock onNavigate={handleNavigate} />
        </div>
      </div>

      {/* 2-Column Compact Horizontal Grid Matching Top Surveillance Dock Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((p) => {
          const Icon = getProjectIcon(p.id);
          const accentStyles = ACCENT_CARD_STYLES[p.accent];
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedProject(p)}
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
                    {p.title}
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

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#080B11]/85 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto overflow-x-hidden rounded-3xl bg-[#0B0F17] border border-[#22d3ee]/40 shadow-[0_0_50px_rgba(34,211,238,0.25)] p-5 sm:p-8 flex flex-col gap-6 relative text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div className="flex flex-col gap-2.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  {selectedProject.statusBadge && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/40">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {selectedProject.statusBadge}
                    </span>
                  )}
                  {selectedProject.projectType && (
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${PROJECT_KIND_STYLES[selectedProject.projectType]}`}
                    >
                      {selectedProject.projectType}
                    </span>
                  )}
                  {selectedProject.categoryTags?.length ? (
                    selectedProject.categoryTags.map((catTag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-mono text-[#22d3ee] border border-[#22d3ee]/35 bg-[#22d3ee]/10 font-medium"
                      >
                        {catTag}
                      </span>
                    ))
                  ) : (
                    <>
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono text-[#22d3ee] border border-[#22d3ee]/40 bg-[#22d3ee]/10 font-medium">
                        {selectedProject.tag}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 font-semibold tracking-wider uppercase">
                        {selectedProject.type}
                      </span>
                    </>
                  )}
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white tracking-tight break-words">
                  {selectedProject.modalTitle ?? selectedProject.title}
                </h3>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors shrink-0"
                aria-label="Close details"
              >
                <span className="material-symbols-outlined text-[20px] block">close</span>
              </button>
            </div>

            {/* Case Study Sections: Problem & Solution OR Overview */}
            {selectedProject.problem || selectedProject.solution ? (
              <div className="flex flex-col gap-5">
                {selectedProject.problem && (
                  <div className="flex flex-col gap-2">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[#22d3ee] font-bold">
                      The Problem
                    </h4>
                    <p className="text-slate-200 text-sm leading-relaxed font-sans break-words">
                      {selectedProject.problem}
                    </p>
                  </div>
                )}

                {selectedProject.solution && (
                  <div className="flex flex-col gap-2">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-bold">
                      The Solution
                    </h4>
                    <p className="text-slate-200 text-sm leading-relaxed font-sans break-words">
                      {selectedProject.solution}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              selectedProject.fullOverview && (
                <div className="flex flex-col gap-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#22d3ee] font-bold">
                    System Architecture &amp; Overview
                  </h4>
                  <p className="text-slate-200 text-sm leading-relaxed font-sans break-words">
                    {selectedProject.fullOverview}
                  </p>
                </div>
              )
            )}

            {/* Key Features OR Core Implementation Highlights */}
            {(selectedProject.features?.length || selectedProject.deliverables?.length) && (
              <div className="flex flex-col gap-2.5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#22d3ee] font-bold">
                  {selectedProject.features?.length
                    ? "Key Features"
                    : "Core Implementation Highlights"}
                </h4>
                <div className="flex flex-col gap-2">
                  {(selectedProject.features ?? selectedProject.deliverables ?? []).map(
                    (item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 break-words"
                      >
                        <span className="text-emerald-400 text-sm mt-0.5 shrink-0">✦</span>
                        <span>{item}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            {/* Key Result Badge */}
            {selectedProject.keyResult && (
              <div className="p-3.5 rounded-2xl bg-[#080B11] border border-emerald-400/50 shadow-[0_0_18px_rgba(52,211,153,0.15)] flex items-center gap-3">
                <span className="material-symbols-outlined text-emerald-400 text-[22px] shrink-0">
                  check_circle
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    Key Result
                  </span>
                  <span className="text-emerald-400 font-mono font-bold text-xs sm:text-sm break-words">
                    {selectedProject.keyResult}
                  </span>
                </div>
              </div>
            )}

            {/* Tech Stack Chips */}
            {selectedProject.techTags && (
              <div className="flex flex-col gap-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 font-bold">
                  {selectedProject.features?.length ? "Tech Stack" : "Technologies Used"}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techTags.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-[#080B11] border border-white/10 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Footer Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2 border-t border-white/10">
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
                    <span>{link.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                );
              })}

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
                  <span>Interactive Sample Demo</span>
                  <span>&rarr;</span>
                </a>
              )}

              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#080B11] hover:bg-white/10 text-[#22d3ee] border border-[#22d3ee]/40 font-mono text-xs font-bold transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[16px]">terminal</span>
                  <span>{selectedProject.githubLabel ?? "View GitHub Repository"}</span>
                  <span>↗</span>
                </a>
              )}

              {(!selectedProject.demoLinks?.length || selectedProject.ctaLabel) && (
                <a
                  href="#demo-form"
                  onClick={() => setSelectedProject(null)}
                  className={
                    selectedProject.demoLinks?.length
                      ? "w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#080B11] hover:bg-white/10 text-emerald-300 border border-emerald-400/40 font-mono text-xs font-bold uppercase tracking-wider text-center transition-all flex items-center justify-center gap-2"
                      : "w-full sm:w-auto flex-1 py-2.5 px-5 rounded-full bg-gradient-to-r from-[#22d3ee] to-[#38bdf8] hover:from-[#38bdf8] hover:to-[#22d3ee] text-[#080B11] font-mono text-xs font-bold uppercase tracking-wider text-center transition-all shadow-[0_0_20px_rgba(34,211,238,0.35)] flex items-center justify-center gap-2"
                  }
                >
                  <span>{selectedProject.ctaLabel ?? "Request Similar Custom Build"}</span>
                  <span>&rarr;</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
