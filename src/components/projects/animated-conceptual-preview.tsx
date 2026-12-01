"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import type { ProjectEntry } from "@/data/projects";

export type ConceptualSurfaceTheme = "dark" | "light" | "lime";
export type ConceptualVariant = "flagship" | "editorial" | "compact" | "case-study";

interface AnimatedConceptualPreviewProps {
  project: ProjectEntry;
  surfaceTheme?: ConceptualSurfaceTheme;
  variant?: ConceptualVariant;
  highlightedModuleSlug?: string | null;
  onHighlightModule?: (slug: string | null) => void;
  className?: string;
}

const THEME_TOKENS: Record<
  ConceptualSurfaceTheme,
  {
    shell: string;
    innerPanel: string;
    mutedPanel: string;
    border: string;
    borderStrong: string;
    heading: string;
    muted: string;
    accentBg: string;
    accentText: string;
    accentBorder: string;
    badge: string;
    strokeAccent: string;
    strokeMuted: string;
  }
> = {
  dark: {
    shell: "bg-[#0A0A0A] border-white/12 text-[#FAF8F5]",
    innerPanel: "bg-[#131313]/95 border-white/10",
    mutedPanel: "bg-[#191919]/90 border-white/8",
    border: "border-white/10",
    borderStrong: "border-[#D0FF35]/45",
    heading: "text-[#FAF8F5]",
    muted: "text-[#A09D97]",
    accentBg: "bg-[#D0FF35]",
    accentText: "text-[#0C0C0C]",
    accentBorder: "border-[#D0FF35]/60",
    badge: "bg-[#0C0C0C]/90 text-[#D0FF35] border-[#D0FF35]/35",
    strokeAccent: "#D0FF35",
    strokeMuted: "rgba(250, 248, 245, 0.22)",
  },
  light: {
    shell: "bg-[#EAEAE3] border-black/12 text-[#0C0C0C]",
    innerPanel: "bg-[#FAF8F5] border-black/10",
    mutedPanel: "bg-[#F0EFE9] border-black/8",
    border: "border-black/10",
    borderStrong: "border-[#0C0C0C]",
    heading: "text-[#0C0C0C]",
    muted: "text-[#585651]",
    accentBg: "bg-[#0C0C0C]",
    accentText: "text-[#D0FF35]",
    accentBorder: "border-[#0C0C0C]",
    badge: "bg-[#0C0C0C] text-[#FAF8F5] border-black/20",
    strokeAccent: "#0C0C0C",
    strokeMuted: "rgba(12, 12, 12, 0.22)",
  },
  lime: {
    shell: "bg-[#10130B] border-[#D0FF35]/35 text-[#FAF8F5]",
    innerPanel: "bg-[#161B0E]/95 border-[#D0FF35]/28",
    mutedPanel: "bg-[#1C2312]/90 border-[#D0FF35]/18",
    border: "border-[#D0FF35]/22",
    borderStrong: "border-[#D0FF35]",
    heading: "text-[#FAF8F5]",
    muted: "text-[#C5CBAE]",
    accentBg: "bg-[#D0FF35]",
    accentText: "text-[#0C0C0C]",
    accentBorder: "border-[#D0FF35]",
    badge: "bg-[#D0FF35] text-[#0C0C0C] border-[#D0FF35]",
    strokeAccent: "#D0FF35",
    strokeMuted: "rgba(208, 255, 53, 0.28)",
  },
};

export function AnimatedConceptualPreview({
  project,
  surfaceTheme = "dark",
  variant = "editorial",
  highlightedModuleSlug = null,
  onHighlightModule,
  className = "",
}: AnimatedConceptualPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { rootMargin: "100px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const pausedClass = !inView || shouldReduceMotion ? "proj-preview-paused" : "";
  const t = THEME_TOKENS[surfaceTheme];

  const heightClass =
    variant === "case-study"
      ? "min-h-[380px] sm:min-h-[440px] lg:min-h-[490px]"
      : variant === "flagship"
      ? "min-h-[340px] sm:min-h-[410px] lg:min-h-[450px]"
      : variant === "compact"
      ? "h-[210px]"
      : "min-h-[270px] sm:min-h-[320px]";

  const renderCanvas = () => {
    switch (project.slug) {
      case "truevalue-platform": {
        const modules = [
          { slug: "truevalue-crm", label: "CRM", tag: "Lifecycle" },
          { slug: "truevalue-appointments", label: "Appointments", tag: "Scheduling" },
          { slug: "truevalue-marketing", label: "Marketing", tag: "Campaigns" },
          { slug: "whatsapp-automation", label: "WhatsApp", tag: "Messaging" },
          { slug: "truevalue-pbx", label: "PBX", tag: "Telephony" },
          { slug: "truevalue-siteflow", label: "SiteFlow", tag: "Web Flows" },
        ];

        return (
          <div className="relative flex flex-col justify-between h-full p-4 sm:p-5 gap-4">
            {/* Layered top chrome bar */}
            <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em]">
              <div className="flex items-center gap-2">
                <span className={`inline-block w-2 h-2 rounded-full ${t.accentBg}`} />
                <span className={t.muted}>Unified SaaS Suite Mesh</span>
              </div>
              <span className={`px-2 py-0.5 rounded border ${t.border} ${t.muted}`}>
                REST APIs · 6 Modules
              </span>
            </div>

            {/* Central suite topology + interactive cards */}
            <div className="relative grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 my-auto transition-transform duration-500 group-hover:-translate-y-0.5">
              {modules.map((mod, idx) => {
                const isActive = highlightedModuleSlug === mod.slug;
                return (
                  <button
                    key={mod.slug}
                    type="button"
                    onMouseEnter={() => onHighlightModule?.(mod.slug)}
                    onMouseLeave={() => onHighlightModule?.(null)}
                    onFocus={() => onHighlightModule?.(mod.slug)}
                    onBlur={() => onHighlightModule?.(null)}
                    className={`relative text-left p-3 sm:p-3.5 rounded-xl border transition-all duration-300 ${
                      isActive
                        ? `${t.innerPanel} ${t.borderStrong} -translate-y-1 shadow-lg`
                        : `${t.mutedPanel} ${t.border} hover:-translate-y-0.5`
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`text-[9px] font-mono uppercase tracking-[0.14em] px-1.5 py-0.5 rounded ${
                          isActive ? `${t.accentBg} ${t.accentText}` : `${t.innerPanel} ${t.muted}`
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isActive ? t.accentBg : "bg-current opacity-30"
                        }`}
                      />
                    </div>
                    <p className={`text-xs sm:text-sm font-semibold tracking-tight ${t.heading}`}>
                      {mod.label}
                    </p>
                    <p className={`text-[10px] font-mono mt-0.5 ${t.muted}`}>{mod.tag}</p>
                    {/* Subtle animated connection indicator bar */}
                    <div className="mt-2.5 h-1 w-full rounded-full overflow-hidden bg-current/10">
                      <div
                        className={`h-full rounded-full proj-bar-anim ${t.accentBg}`}
                        style={{
                          width: isActive ? "100%" : `${56 + ((idx * 11) % 38)}%`,
                          animationDelay: `${idx * 180}ms`,
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom shared core API bus */}
            <div
              className={`relative flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border ${t.innerPanel} ${t.border}`}
            >
              <span className={`text-[10px] font-mono uppercase tracking-[0.14em] ${t.heading}`}>
                Centralized API Layer
              </span>
              <div className="flex items-center gap-2">
                <span className="proj-packet-anim inline-block w-2 h-2 rounded-full bg-[#D0FF35]" />
                <span className={`text-[10px] font-mono ${t.muted}`}>
                  CRM ↔ Messaging ↔ Telephony Sync
                </span>
              </div>
            </div>
          </div>
        );
      }

      case "flyoverseas-ai": {
        return (
          <div className="relative flex flex-col justify-between h-full p-4 sm:p-5 gap-3">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em]">
              <span className={t.muted}>AI Guidance Workspace</span>
              <span className={`px-2 py-0.5 rounded border ${t.border} ${t.heading}`}>
                OpenAI API
              </span>
            </div>

            {/* Layered visual workspace */}
            <div className="relative grid grid-cols-12 gap-3 my-auto items-stretch">
              {/* Neural flow topology card */}
              <div
                className={`col-span-7 p-3.5 rounded-xl border ${t.innerPanel} ${t.border} flex flex-col justify-between transition-transform duration-500 group-hover:-translate-y-1`}
              >
                <span className={`text-[10px] font-mono uppercase tracking-[0.12em] ${t.muted}`}>
                  Reasoning Graph
                </span>
                <svg viewBox="0 0 210 108" className="w-full h-24 my-1" fill="none">
                  <line x1="26" y1="24" x2="105" y2="54" stroke={t.strokeMuted} strokeWidth="1.2" />
                  <line x1="26" y1="84" x2="105" y2="54" stroke={t.strokeMuted} strokeWidth="1.2" />
                  <line x1="105" y1="54" x2="184" y2="24" stroke={t.strokeMuted} strokeWidth="1.2" />
                  <line x1="105" y1="54" x2="184" y2="84" stroke={t.strokeMuted} strokeWidth="1.2" />

                  <line x1="26" y1="24" x2="105" y2="54" stroke={t.strokeAccent} strokeWidth="1.8" className="proj-stream-line" />
                  <line x1="26" y1="84" x2="105" y2="54" stroke={t.strokeAccent} strokeWidth="1.8" className="proj-stream-line" style={{ animationDelay: "300ms" }} />
                  <line x1="105" y1="54" x2="184" y2="24" stroke={t.strokeAccent} strokeWidth="1.8" className="proj-stream-line" style={{ animationDelay: "550ms" }} />
                  <line x1="105" y1="54" x2="184" y2="84" stroke={t.strokeAccent} strokeWidth="1.8" className="proj-stream-line" style={{ animationDelay: "750ms" }} />

                  <circle cx="26" cy="24" r="6" fill={t.strokeAccent} />
                  <circle cx="26" cy="84" r="6" fill={t.strokeAccent} fillOpacity="0.65" />
                  <circle cx="105" cy="54" r="14" fill="currentColor" fillOpacity="0.06" stroke={t.strokeAccent} strokeWidth="1.5" />
                  <text x="105" y="57" textAnchor="middle" fill={t.strokeAccent} fontSize="8" fontFamily="monospace" fontWeight="700">
                    LLM
                  </text>
                  <circle cx="184" cy="24" r="6" fill={t.strokeAccent} />
                  <circle cx="184" cy="84" r="6" fill={t.strokeAccent} fillOpacity="0.7" />
                </svg>
                <div className="flex items-center justify-between text-[9px] font-mono">
                  <span className={t.muted}>Query Context</span>
                  <span className={t.heading}>Structured Guidance</span>
                </div>
              </div>

              {/* Stacked floating response plane */}
              <div
                className={`col-span-5 p-3 rounded-xl border ${t.mutedPanel} ${t.border} flex flex-col justify-between gap-2 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-1.5`}
              >
                <div className="text-[9px] font-mono uppercase tracking-[0.12em] opacity-70">
                  Stack Layers
                </div>
                <div className="space-y-1.5">
                  {["Full Stack UI", "AI Integration", "OpenAI API"].map((item, i) => (
                    <div
                      key={item}
                      className={`px-2 py-1.5 rounded-lg border text-[10px] font-mono flex items-center justify-between ${t.innerPanel} ${t.border}`}
                    >
                      <span className="truncate">{item}</span>
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          i === 1 ? "bg-[#D0FF35]" : "bg-current opacity-40"
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case "flyoverseas-intelligent-chatbot": {
        return (
          <div className="relative flex flex-col justify-between h-full p-4 sm:p-5 gap-3">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em]">
              <span className={t.muted}>Conversational AI Assistant</span>
              <span className={`px-2 py-0.5 rounded border ${t.border} ${t.heading}`}>
                OpenAI API · REST
              </span>
            </div>

            {/* Multi-layered chat interface mockup */}
            <div className="my-auto space-y-2.5 transition-transform duration-500 group-hover:-translate-y-1">
              <div className="flex justify-end">
                <div className={`max-w-[78%] px-3.5 py-2 rounded-2xl rounded-br-sm border text-[11px] font-mono ${t.innerPanel} ${t.borderStrong}`}>
                  <span className={t.heading}>Overseas Query Workflow → Intent Routing</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-mono font-bold shrink-0 ${t.accentBg} ${t.accentText}`}>
                  AI
                </div>
                <div className={`flex-1 p-3 rounded-2xl rounded-tl-sm border ${t.mutedPanel} ${t.border} space-y-2`}>
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono uppercase tracking-[0.12em] ${t.muted}`}>
                      Automated Response Stream
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="proj-typing-anim w-1.5 h-1.5 rounded-full bg-[#D0FF35]" />
                      <span className="proj-typing-anim w-1.5 h-1.5 rounded-full bg-[#D0FF35]" style={{ animationDelay: "180ms" }} />
                      <span className="proj-typing-anim w-1.5 h-1.5 rounded-full bg-[#D0FF35]" style={{ animationDelay: "360ms" }} />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    {["REST APIs", "Context", "Automation"].map((pill) => (
                      <div
                        key={pill}
                        className={`px-2 py-1 rounded border text-[9px] font-mono text-center ${t.innerPanel} ${t.border}`}
                      >
                        {pill}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case "automated-job-aggregation": {
        const stages = [
          { title: "Collect", tool: "Playwright" },
          { title: "Normalize", tool: "Python" },
          { title: "Aggregate", tool: "Backend Service" },
        ];
        return (
          <div className="relative flex flex-col justify-between h-full p-4 sm:p-5 gap-3">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em]">
              <span className={t.muted}>Pipeline Execution Flow</span>
              <span className={`px-2 py-0.5 rounded border ${t.border} ${t.heading}`}>
                Python · Playwright
              </span>
            </div>

            <div className="my-auto grid grid-cols-3 gap-2.5 transition-transform duration-500 group-hover:-translate-y-1">
              {stages.map((stage, idx) => (
                <div
                  key={stage.title}
                  className={`relative p-3 rounded-xl border ${t.innerPanel} ${
                    idx === 1 ? t.borderStrong : t.border
                  } flex flex-col justify-between gap-2`}
                >
                  <span className={`text-[9px] font-mono uppercase tracking-[0.14em] ${t.muted}`}>
                    Stage 0{idx + 1}
                  </span>
                  <p className={`text-xs font-semibold ${t.heading}`}>{stage.title}</p>
                  <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border w-fit ${t.mutedPanel} ${t.border}`}>
                    {stage.tool}
                  </span>
                </div>
              ))}
            </div>

            <div className={`px-3 py-2 rounded-xl border flex items-center justify-between ${t.mutedPanel} ${t.border}`}>
              <span className={`text-[10px] font-mono ${t.muted}`}>Job Listing Stream</span>
              <div className="flex items-center gap-1.5">
                <span className="proj-packet-anim inline-block w-5 h-1.5 rounded-full bg-[#D0FF35]" />
                <span className={`text-[10px] font-mono ${t.heading}`}>Web Automation</span>
              </div>
            </div>
          </div>
        );
      }

      case "study-streak": {
        const sections = ["Reading", "Writing", "Listening", "Speaking"];
        const exams = ["IELTS", "TOEFL", "PTE", "GRE", "Duolingo", "GMAT"];
        return (
          <div className="relative flex flex-col justify-between h-full p-4 sm:p-5 gap-3">
            <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em]">
              <span className={t.muted}>Exam Assessment Interface</span>
              <span className={`px-2 py-0.5 rounded border ${t.border} ${t.heading}`}>
                Mock · Practice · Full-Length
              </span>
            </div>

            {/* 4 core IELTS assessment sections */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 my-auto transition-transform duration-500 group-hover:-translate-y-1">
              {sections.map((section, idx) => (
                <div
                  key={section}
                  className={`p-2.5 rounded-xl border flex flex-col justify-between gap-2 ${
                    idx === 2 ? `${t.innerPanel} ${t.borderStrong}` : `${t.mutedPanel} ${t.border}`
                  }`}
                >
                  <span className={`text-[9px] font-mono uppercase ${t.muted}`}>
                    Module 0{idx + 1}
                  </span>
                  <p className={`text-xs font-semibold ${t.heading}`}>{section}</p>
                  <div className="h-5 flex items-end gap-1">
                    {[0.5, 0.9, 0.65, 1, 0.7].map((scale, barIdx) => (
                      <span
                        key={barIdx}
                        className={`proj-bar-anim flex-1 rounded-sm ${
                          idx === 2 ? t.accentBg : "bg-current opacity-35"
                        }`}
                        style={{
                          height: `${Math.round(scale * 100)}%`,
                          animationDelay: `${(idx + barIdx) * 140}ms`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Verified exam suite chips */}
            <div className="flex flex-wrap gap-1.5">
              {exams.map((exam) => (
                <span
                  key={exam}
                  className={`px-2 py-0.5 rounded border text-[9px] font-mono uppercase tracking-[0.12em] ${t.innerPanel} ${t.border} ${t.heading}`}
                >
                  {exam}
                </span>
              ))}
            </div>
          </div>
        );
      }

      case "tube-master": {
        const erpModules = [
          { name: "Financial", sub: "Records" },
          { name: "Inventory", sub: "Stock Control" },
          { name: "Production", sub: "Planning" },
          { name: "Reporting", sub: "Analytics" },
        ];
        return (
          <div className="relative flex flex-col justify-between h-full p-4 sm:p-5 gap-3">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em]">
              <span className={t.muted}>ERP & CRM Operations Console</span>
              <span className={`px-2 py-0.5 rounded border ${t.border} ${t.heading}`}>
                React · Redux
              </span>
            </div>

            <div className="grid grid-cols-12 gap-2.5 my-auto transition-transform duration-500 group-hover:-translate-y-1">
              <div className="col-span-7 grid grid-cols-2 gap-2">
                {erpModules.map((mod, idx) => (
                  <div
                    key={mod.name}
                    className={`p-2.5 rounded-xl border ${t.innerPanel} ${
                      idx === 2 ? t.borderStrong : t.border
                    }`}
                  >
                    <p className={`text-[11px] font-semibold ${t.heading}`}>{mod.name}</p>
                    <p className={`text-[9px] font-mono ${t.muted}`}>{mod.sub}</p>
                  </div>
                ))}
              </div>
              <div className={`col-span-5 p-3 rounded-xl border flex flex-col justify-between ${t.mutedPanel} ${t.border}`}>
                <span className={`text-[9px] font-mono uppercase tracking-[0.12em] ${t.muted}`}>
                  Reporting View
                </span>
                <div className="h-16 flex items-end gap-1.5 pt-2">
                  {[0.45, 0.85, 0.62, 0.95, 0.74].map((h, i) => (
                    <div
                      key={i}
                      className={`proj-bar-anim flex-1 rounded-t ${
                        i === 3 ? t.accentBg : "bg-current opacity-35"
                      }`}
                      style={{
                        height: `${Math.round(h * 100)}%`,
                        animationDelay: `${i * 200}ms`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case "pabau": {
        const capabilities = [
          "Patient Records",
          "Online Intake Forms",
          "Clinic Inventory",
          "Third-Party APIs",
        ];
        return (
          <div className="relative flex flex-col justify-between h-full p-4 sm:p-5 gap-3">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em]">
              <span className={t.muted}>Clinic Practice Workspace</span>
              <span className={`px-2 py-0.5 rounded border ${t.border} ${t.heading}`}>
                GraphQL Caching
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 my-auto transition-transform duration-500 group-hover:-translate-y-1">
              {capabilities.map((cap, i) => (
                <div
                  key={cap}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                    i === 0 ? `${t.innerPanel} ${t.borderStrong}` : `${t.mutedPanel} ${t.border}`
                  }`}
                >
                  <div>
                    <span className={`block text-[9px] font-mono uppercase ${t.muted}`}>
                      Module 0{i + 1}
                    </span>
                    <span className={`text-xs font-semibold ${t.heading}`}>{cap}</span>
                  </div>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      i === 0 ? "bg-[#D0FF35]" : "bg-current opacity-30"
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        );
      }

      case "jofo-salami-slicing": {
        return (
          <div className="relative flex flex-col justify-between h-full p-4 sm:p-5 gap-3">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em]">
              <span className={t.muted}>Grocery Storefront Canvas</span>
              <span className={`px-2 py-0.5 rounded border ${t.border} ${t.heading}`}>
                Next.js · GraphQL
              </span>
            </div>

            <div className="grid grid-cols-12 gap-3 my-auto transition-transform duration-500 group-hover:-translate-y-1">
              {/* Interactive highlight / brighten frame representation */}
              <div className={`col-span-7 p-3.5 rounded-xl border flex flex-col justify-between relative overflow-hidden ${t.innerPanel} ${t.borderStrong}`}>
                <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.12em]">
                  <span className={t.muted}>Product Showcase</span>
                  <span className={`px-1.5 py-0.5 rounded ${t.accentBg} ${t.accentText}`}>
                    Highlight + Brighten
                  </span>
                </div>
                <div className="my-3 flex items-center justify-center">
                  <div className="relative w-20 h-14 rounded-lg border border-current/25 flex items-center justify-center transition-all duration-500 group-hover:scale-105 group-hover:brightness-125">
                    <div className="w-10 h-10 rounded-full border-2 border-[#D0FF35]/70" />
                  </div>
                </div>
                <span className={`text-[9px] font-mono ${t.muted}`}>
                  Tailwind CSS Responsive Grid
                </span>
              </div>

              {/* GraphQL cached catalog panel */}
              <div className={`col-span-5 p-3 rounded-xl border flex flex-col justify-between ${t.mutedPanel} ${t.border}`}>
                <span className={`text-[9px] font-mono uppercase tracking-[0.12em] ${t.muted}`}>
                  Catalog Cache
                </span>
                <div className="space-y-1.5">
                  <div className={`px-2 py-1.5 rounded border text-[9px] font-mono ${t.innerPanel} ${t.border}`}>
                    GraphQL Storefront
                  </div>
                  <div className={`px-2 py-1.5 rounded border text-[9px] font-mono flex items-center justify-between ${t.innerPanel} ${t.border}`}>
                    <span>Sync</span>
                    <span className="proj-cart-anim w-2 h-2 rounded-full bg-[#D0FF35]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case "truevalue-crm":
      case "truevalue-appointments":
      case "truevalue-marketing":
      case "whatsapp-automation":
      case "truevalue-pbx":
      case "truevalue-siteflow": {
        const moduleConfigs: Record<
          string,
          { label: string; badge: string; nodes: string[]; channel: string }
        > = {
          "truevalue-crm": {
            label: "Customer Lifecycle Workspace",
            badge: "TrueValue CRM",
            nodes: ["Customer Records", "Pipeline Stages", "Lifecycle Sync"],
            channel: "Platform Core ↔ CRM API",
          },
          "truevalue-appointments": {
            label: "Scheduling & Calendar Mesh",
            badge: "TrueValue Appointments",
            nodes: ["Slot Allocation", "Booking Rules", "Calendar Sync"],
            channel: "Platform Core ↔ Scheduling",
          },
          "truevalue-marketing": {
            label: "Campaign Automation Engine",
            badge: "TrueValue Marketing",
            nodes: ["Audience Segments", "Campaign Workflows", "Outbound Flow"],
            channel: "Platform Core ↔ Workflows",
          },
          "whatsapp-automation": {
            label: "Webhook Messaging Pipeline",
            badge: "WhatsApp Automation",
            nodes: ["Inbound Webhook", "Event Trigger", "Automated Dispatch"],
            channel: "Webhooks ↔ Messaging Bus",
          },
          "truevalue-pbx": {
            label: "Cloud Telephony & Call Routing",
            badge: "TrueValue PBX",
            nodes: ["Voice Trunk", "Call Routing", "CRM Activity Sync"],
            channel: "Telephony API ↔ Platform Core",
          },
          "truevalue-siteflow": {
            label: "Web Site & Workflow Studio",
            badge: "TrueValue SiteFlow",
            nodes: ["Landing Flows", "Form Handlers", "Platform Lead Sync"],
            channel: "Web Workflows ↔ Suite Hub",
          },
        };

        const cfg = moduleConfigs[project.slug];

        return (
          <div className="relative flex flex-col justify-between h-full p-5 sm:p-6 gap-4">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em]">
              <span className={t.muted}>{cfg.label}</span>
              <span className={`px-2 py-0.5 rounded border ${t.borderStrong} ${t.heading}`}>
                {cfg.badge}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto transition-transform duration-500 group-hover:-translate-y-1">
              {cfg.nodes.map((node, idx) => (
                <div
                  key={node}
                  className={`p-3.5 rounded-xl border flex flex-col justify-between gap-2.5 ${
                    idx === 1 ? `${t.innerPanel} ${t.borderStrong}` : `${t.mutedPanel} ${t.border}`
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[9px] font-mono uppercase ${t.muted}`}>
                      Stage 0{idx + 1}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        idx === 1 ? "bg-[#D0FF35]" : "bg-current opacity-35"
                      }`}
                    />
                  </div>
                  <p className={`text-xs sm:text-sm font-semibold ${t.heading}`}>{node}</p>
                  <div className="h-1 w-full rounded-full overflow-hidden bg-current/10">
                    <div
                      className={`h-full rounded-full proj-bar-anim ${t.accentBg}`}
                      style={{
                        width: idx === 1 ? "100%" : "68%",
                        animationDelay: `${idx * 220}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className={`px-3.5 py-2.5 rounded-xl border flex items-center justify-between ${t.innerPanel} ${t.border}`}>
              <span className={`text-[10px] font-mono uppercase tracking-[0.12em] ${t.muted}`}>
                {cfg.channel}
              </span>
              <span className="proj-packet-anim inline-block w-5 h-1.5 rounded-full bg-[#D0FF35]" />
            </div>
          </div>
        );
      }

      default:
        return (
          <div className="flex flex-col justify-center items-center h-full p-6 text-center">
            <span className={`text-xs font-mono uppercase tracking-[0.16em] ${t.muted}`}>
              {project.category}
            </span>
            <p className={`text-lg font-display font-bold mt-2 ${t.heading}`}>
              {project.title}
            </p>
          </div>
        );
    }
  };

  return (
    <div
      ref={containerRef}
      aria-label={`Conceptual interface preview for ${project.title}`}
      className={`group relative w-full ${heightClass} rounded-2xl border overflow-hidden select-none transition-colors duration-300 ${t.shell} ${pausedClass} ${className}`}
    >
      {/* Subtle blueprint dot grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            surfaceTheme === "light"
              ? "radial-gradient(circle, rgba(12,12,12,0.22) 1px, transparent 1px)"
              : "radial-gradient(circle, rgba(208,255,53,0.2) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Ambient corner depth gradient */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            surfaceTheme === "light"
              ? "linear-gradient(135deg, rgba(12,12,12,0.02) 0%, transparent 60%)"
              : "radial-gradient(circle at 85% 15%, rgba(208, 255, 53, 0.09), transparent 55%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full">{renderCanvas()}</div>

      {/* Explicit non-fabricated disclaimer badge */}
      <span
        className={`pointer-events-none absolute bottom-3 right-3 z-20 inline-flex items-center px-2.5 py-1 rounded-full text-[9px] font-mono uppercase tracking-[0.14em] border backdrop-blur-xs ${t.badge}`}
      >
        Conceptual Preview
      </span>
    </div>
  );
}
