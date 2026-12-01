"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import {
  Activity,
  Bot,
  Boxes,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  HeartPulse,
  Layers,
  ShoppingBag,
} from "lucide-react";
import type { ProjectEntry } from "@/data/projects";

interface ProjectHeroVisualProps {
  project: ProjectEntry;
  moduleCount?: number;
}

export function ProjectHeroVisual({
  project,
  moduleCount = 0,
}: ProjectHeroVisualProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [inView, setInView] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [activeLayer, setActiveLayer] = useState<number>(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({
      rx: Number((-ny * 5).toFixed(2)),
      ry: Number((nx * 6).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const pausedClass = !inView || shouldReduceMotion ? "proj-preview-paused" : "";

  const getVisualConfig = () => {
    if (project.kind === "platform") {
      return {
        tag: "Multi-Module Suite",
        Icon: Layers,
        nodes: ["CRM Core", "Messaging", "Telephony", "Workflows"],
        accentLabel: `${moduleCount} Connected Modules`,
      };
    }
    if (project.kind === "module") {
      return {
        tag: "Platform Module",
        Icon: Boxes,
        nodes: ["TrueValue Core", project.title, "REST / Webhooks"],
        accentLabel: "Shared Suite Integration",
      };
    }
    if (project.slug === "flyoverseas-intelligent-chatbot") {
      return {
        tag: "Conversational AI",
        Icon: Bot,
        nodes: ["User Query", "Intent Parser", "OpenAI Response"],
        accentLabel: "Automated Dialogue Flow",
      };
    }
    if (project.slug === "automated-job-aggregation") {
      return {
        tag: "Automation Service",
        Icon: Cpu,
        nodes: ["Playwright Collector", "Python Normalizer", "Structured Index"],
        accentLabel: "Automated Job Pipeline",
      };
    }
    if (project.category === "AI & Automation") {
      return {
        tag: "AI Platform",
        Icon: Cpu,
        nodes: ["Context Input", "OpenAI Inference", "Guidance Interface"],
        accentLabel: "AI-Enabled Web System",
      };
    }
    if (project.category === "EdTech Web Application") {
      return {
        tag: "Online Assessment",
        Icon: GraduationCap,
        nodes: ["Reading", "Writing", "Listening", "Speaking"],
        accentLabel: "Multi-Exam Prep UI",
      };
    }
    if (project.category === "ERP & CRM Application") {
      return {
        tag: "ERP & CRM Suite",
        Icon: Database,
        nodes: ["Finance", "Inventory", "Production", "Reporting"],
        accentLabel: "Operational Control Plane",
      };
    }
    if (project.category === "Healthcare SaaS") {
      return {
        tag: "Healthcare SaaS",
        Icon: HeartPulse,
        nodes: ["Patient Records", "Intake Forms", "GraphQL Cache"],
        accentLabel: "Clinic Management System",
      };
    }
    if (project.category === "E-Commerce Web Application") {
      return {
        tag: "Next.js Storefront",
        Icon: ShoppingBag,
        nodes: ["Catalog View", "Highlight UI", "GraphQL Cache"],
        accentLabel: "Tailwind Commerce Surface",
      };
    }
    return {
      tag: project.category,
      Icon: Globe,
      nodes: project.technologies.slice(0, 3),
      accentLabel: project.employer,
    };
  };

  const { tag, Icon, nodes, accentLabel } = getVisualConfig();

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-hidden="true"
      className={`relative w-full h-[290px] sm:h-[330px] rounded-3xl border border-white/12 bg-[#0F0F0F] overflow-hidden select-none ${pausedClass}`}
      style={{ perspective: "1000px" }}
    >
      {/* Focused atmospheric backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 75% 22%, rgba(208, 255, 53, 0.14), transparent 58%)",
        }}
      />

      {/* Interactive 3D perspective stage */}
      <div
        className="relative h-full w-full p-5 sm:p-6 flex flex-col justify-between transition-transform duration-300 ease-out"
        style={{
          transform: shouldReduceMotion
            ? "none"
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161A0E] border border-[#D0FF35]/35">
            <Icon className="w-3.5 h-3.5 text-[#D0FF35]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D0FF35]">
              {tag}
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
            {project.employer}
          </span>
        </div>

        {/* Center layered interactive glass planes */}
        <div className="relative my-auto space-y-2.5">
          {nodes.map((node, idx) => {
            const isActive = activeLayer === idx;
            return (
              <div
                key={node}
                onMouseEnter={() => setActiveLayer(idx)}
                className={`relative flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-all duration-300 cursor-default ${
                  isActive
                    ? "bg-[#171D0D] border-[#D0FF35]/70 translate-x-1 shadow-lg"
                    : "bg-[#141414]/90 border-white/10 hover:border-white/25"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono text-[10px] font-bold ${
                      isActive
                        ? "bg-[#D0FF35] text-[#0C0C0C]"
                        : "bg-white/6 text-white/60"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#FAF8F5]">
                    {node}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Activity
                    className={`w-3.5 h-3.5 transition-colors ${
                      isActive ? "text-[#D0FF35]" : "text-white/25"
                    }`}
                  />
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isActive ? "bg-[#D0FF35] proj-packet-anim" : "bg-white/20"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom schematic status bar */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10 font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
          <span>{accentLabel}</span>
          <span className="text-[#D0FF35]">Architecture View</span>
        </div>
      </div>
    </div>
  );
}
