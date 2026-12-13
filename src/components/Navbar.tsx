import React, { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

interface NavbarProps {
  onTriggerToast?: (msg: string) => void;
  onOpenAssistant?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAssistant }) => {
  const [activeSection, setActiveSection] = useState("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { id: "hero", name: "about" },
        { id: "interactive-agent", name: "assistant" },
        { id: "deployments", name: "projects" },
        { id: "tech-arsenal", name: "arsenal" },
        { id: "roi-calculator", name: "roi" },
        { id: "experience", name: "resume" },
        { id: "demo-form", name: "contact" },
      ];

      const scrollPos = window.scrollY + 200;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(s.name);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#hero", id: "about" },
    {
      label: "Portfolio Chatbot",
      href: "#interactive-agent",
      id: "assistant",
      isAssistant: true,
    },
    { label: "Projects", href: "#deployments", id: "projects" },
    { label: "Technical Arsenal", href: "#tech-arsenal", id: "arsenal" },
    { label: "ROI Calculator", href: "#roi-calculator", id: "roi" },
    { label: "Portfolio & CV", href: "#experience", id: "resume" },
    { label: "Contact", href: "#demo-form", id: "contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/80 dark:bg-[#080B11]/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/5 shadow-sm dark:shadow-2xl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Profile */}
        <a href="#hero" className="flex items-center gap-2 sm:gap-3 group shrink min-w-0">
          <div className="relative shrink-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-emerald-500/60 dark:border-emerald-400/60 p-0.5 bg-white dark:bg-[#0B0F17] transition-colors">
              <img
                src="/IMG_0048.JPG"
                alt="Nadeem Anjum"
                className="w-full h-full rounded-full object-cover object-top"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/profile.jpg";
                }}
              />
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500 dark:bg-emerald-400 border-2 border-white dark:border-[#080B11]"></span>
          </div>

          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-display font-extrabold text-[#0F172A] dark:text-white text-sm sm:text-base tracking-tight leading-tight truncate">
                Nadeem Anjum
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/30 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                AVAILABLE
              </span>
            </div>
            <span className="font-mono text-[9px] sm:text-[10px] text-blue-600 dark:text-[#22d3ee] font-semibold tracking-wider uppercase whitespace-nowrap truncate">
              AI SOLUTIONS &amp; AUTOMATION EXPERT
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-6 text-sm">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  setActiveSection(link.id);
                  if (link.isAssistant) {
                    e.preventDefault();
                    onOpenAssistant?.();
                  }
                }}
                className={`relative py-1 transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap text-[13px] font-sans dark:font-mono dark:text-xs ${
                  link.isAssistant
                    ? "text-blue-600 dark:text-[#22d3ee] font-semibold"
                    : isActive
                    ? "text-[#0F172A] dark:text-white font-semibold"
                    : "text-[#475569] hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white font-medium"
                }`}
              >
                {link.isAssistant && (
                  <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-[#22d3ee] animate-pulse"></span>
                )}
                <span>{link.label}</span>
                {isActive && !link.isAssistant && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 dark:bg-[#a855f7] rounded-full"></span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Right CTA, Theme Switcher & Mobile Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Sleek Sun/Moon Pill Theme Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Light/Dark Theme"
            title={isDark ? "Switch to Executive Studio Light" : "Switch to Dark Mode"}
            className="relative inline-flex items-center justify-center w-9 h-9 sm:w-auto sm:h-9 sm:px-3 rounded-full bg-slate-100 hover:bg-slate-200/80 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200/90 dark:border-white/15 text-slate-700 dark:text-slate-200 transition-all duration-300 active:scale-95 shrink-0"
          >
            <span className="relative w-4 h-4 flex items-center justify-center">
              <Sun
                className={`w-4 h-4 text-amber-500 transition-all duration-300 absolute ${
                  isDark ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"
                }`}
              />
              <Moon
                className={`w-4 h-4 text-cyan-300 transition-all duration-300 absolute ${
                  isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"
                }`}
              />
            </span>
            <span className="hidden md:inline-block ml-1.5 text-[11px] font-sans font-semibold tracking-tight">
              {isDark ? "Dark" : "Studio"}
            </span>
          </button>

          <a
            href="#demo-form"
            className="px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-full bg-[#0F172A] hover:bg-indigo-600 text-white dark:bg-gradient-to-r dark:from-[#22d3ee] dark:to-[#38bdf8] dark:hover:from-[#38bdf8] dark:hover:to-[#22d3ee] dark:text-[#080B11] font-sans dark:font-mono text-[11px] sm:text-xs font-semibold dark:font-bold dark:uppercase tracking-tight dark:tracking-wider transition-all duration-300 shadow-sm hover:shadow-md dark:shadow-[0_0_20px_rgba(34,211,238,0.35)] dark:hover:shadow-[0_0_28px_rgba(34,211,238,0.5)] hover:-translate-y-0.5 active:scale-[0.98] flex items-center gap-1 shrink-0 whitespace-nowrap"
          >
            <span>Hire Specialist</span>
            <span className="hidden sm:inline">&rarr;</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-1.5 sm:p-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white shrink-0 transition-colors"
            aria-label="Toggle Menu"
          >
            <span className="material-symbols-outlined text-[18px] sm:text-[20px] block">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white/95 dark:bg-[#0B0F17]/95 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 px-4 py-3 flex flex-col gap-1.5 transition-colors">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => {
                setActiveSection(link.id);
                setMobileMenuOpen(false);
                if (link.isAssistant) {
                  e.preventDefault();
                  onOpenAssistant?.();
                }
              }}
              className={`px-3 py-2 rounded-lg text-xs font-sans dark:font-mono transition-colors flex items-center justify-between ${
                activeSection === link.id
                  ? "bg-blue-50 text-blue-700 font-semibold dark:bg-[#22d3ee]/10 dark:text-[#22d3ee] dark:font-bold"
                  : "text-[#475569] hover:bg-slate-100 hover:text-[#0F172A] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2">
                {link.isAssistant && (
                  <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-[#22d3ee]"></span>
                )}
                <span>{link.label}</span>
              </span>
              <span className="text-slate-400 dark:text-slate-500">&rarr;</span>
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
