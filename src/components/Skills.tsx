import React from "react";
import { handleSpotlightMove } from "../utils/spotlight";

interface SkillGroup {
  title: string;
  subtitle: string;
  icon: string;
  accentClass: string;
  badgeClass: string;
  tags: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Generative AI & LLMs",
    subtitle: "RAG pipelines, prompt grounding & conversational agents",
    icon: "auto_awesome",
    accentClass: "text-blue-600 dark:text-[#22d3ee]",
    badgeClass:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-[#22d3ee]/30 dark:bg-[#22d3ee]/10 dark:text-[#22d3ee]",
    tags: ["Google Gemini", "OpenAI GPT-4o", "LangChain", "ChromaDB", "Vector RAG", "Voiceflow"],
  },
  {
    title: "Automation & n8n",
    subtitle: "Webhooks, CRM synchronization & messaging workflows",
    icon: "alt_route",
    accentClass: "text-indigo-600 dark:text-[#c084fc]",
    badgeClass:
      "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-[#a855f7]/35 dark:bg-[#a855f7]/10 dark:text-[#c084fc]",
    tags: ["n8n Workflows", "REST Webhooks", "WhatsApp Cloud API", "Google Sheets API", "Google Apps Script"],
  },
  {
    title: "Data Science & ML",
    subtitle: "Supervised classification, vision & model evaluation",
    icon: "query_stats",
    accentClass: "text-emerald-600 dark:text-[#34d399]",
    badgeClass:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-300",
    tags: ["Python", "Scikit-Learn", "Pandas & NumPy", "Computer Vision", "ROC-AUC Validation", "Streamlit"],
  },
  {
    title: "Full-Stack & Databases",
    subtitle: "Interactive web apps, APIs & containerized deployment",
    icon: "layers",
    accentClass: "text-sky-600 dark:text-[#38bdf8]",
    badgeClass:
      "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-400/30 dark:bg-sky-500/10 dark:text-sky-300",
    tags: ["React & TypeScript", "Next.js 14", "Tailwind CSS", "FastAPI", "PostgreSQL & Supabase", "Docker & Git"],
  },
];

export const Skills: React.FC = () => {
  return (
    <section className="w-full flex flex-col gap-6" id="tech-arsenal">
      {/* Header */}
      <div className="flex flex-col gap-1 px-1">
        <span className="font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-[#22d3ee] font-bold">
          CORE STACK &amp; CAPABILITIES
        </span>
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#0F172A] dark:text-white tracking-tight">
          Technical Arsenal
        </h2>
        <p className="text-[#475569] dark:text-slate-300 text-sm max-w-2xl font-sans">
          Grouped frameworks, automation tools, vector storage, and machine learning libraries used across client and personal builds.
        </p>
      </div>

      {/* Grouped Skill Tag Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.title}
            onMouseMove={handleSpotlightMove}
            className="shining-card p-5 sm:p-6 flex flex-col gap-4"
          >
            <div className="flex items-start gap-3.5 relative z-10">
              <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200 dark:bg-[#080B11] dark:border-white/10 flex items-center justify-center shrink-0 shadow-sm dark:shadow-inner">
                <span className={`material-symbols-outlined text-[24px] ${group.accentClass}`}>
                  {group.icon}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <h3 className="font-display font-bold text-base sm:text-lg text-[#0F172A] dark:text-white">
                  {group.title}
                </h3>
                <p className="font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                  {group.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 relative z-10">
              {group.tags.map((tag) => (
                <span
                  key={tag}
                  className={`px-3 py-1 rounded-full border font-mono text-xs font-medium ${group.badgeClass}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
