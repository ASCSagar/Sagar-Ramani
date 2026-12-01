"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowRight, ShieldAlert, Wrench } from "lucide-react";

interface ProblemSolutionBridgeProps {
  businessProblem?: string;
  solutionSummary?: string;
  solutionType?: "implemented" | "proposed";
}

export function ProblemSolutionBridge({
  businessProblem,
  solutionSummary,
  solutionType,
}: ProblemSolutionBridgeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [inView, setInView] = useState(true);
  const [hoveredSide, setHoveredSide] = useState<"problem" | "solution" | null>(
    null
  );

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

  if (!businessProblem && !solutionSummary) return null;

  const pausedClass = !inView || shouldReduceMotion ? "proj-preview-paused" : "";
  const bothPresent = Boolean(businessProblem && solutionSummary);

  return (
    <div
      ref={containerRef}
      className={`relative grid grid-cols-1 gap-6 ${
        bothPresent ? "lg:grid-cols-11 items-stretch" : "md:grid-cols-1"
      } ${pausedClass}`}
    >
      {businessProblem && (
        <div
          onMouseEnter={() => setHoveredSide("problem")}
          onMouseLeave={() => setHoveredSide(null)}
          className={`${
            bothPresent ? "lg:col-span-5" : ""
          } rounded-2xl border p-6 sm:p-8 space-y-4 transition-colors duration-300 ${
            hoveredSide === "problem"
              ? "bg-[#131313] border-[#D0FF35]/55"
              : "bg-white/[0.02] border-white/10"
          }`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                <ShieldAlert className="size-4 text-[#D0FF35]" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg font-bold text-white">
                Business Problem
              </h3>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
              Challenge
            </span>
          </div>
          <p className="font-body text-sm sm:text-base text-white/80 leading-relaxed">
            {businessProblem}
          </p>
        </div>
      )}

      {/* Animated Visual Connection Bridge between Problem & Solution */}
      {bothPresent && (
        <div
          aria-hidden="true"
          className="lg:col-span-1 flex lg:flex-col items-center justify-center gap-2 py-1 lg:py-4"
        >
          {/* Desktop horizontal bridge */}
          <svg
            viewBox="0 0 80 48"
            className="hidden lg:block w-full h-12"
            fill="none"
          >
            <line
              x1="4"
              y1="24"
              x2="76"
              y2="24"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.5"
            />
            <line
              x1="4"
              y1="24"
              x2="76"
              y2="24"
              stroke="#D0FF35"
              strokeWidth="2.2"
              className="proj-stream-line"
            />
            <circle cx="40" cy="24" r="12" fill="#0C0C0C" stroke="#D0FF35" strokeWidth="1.5" />
          </svg>
          <div className="lg:hidden inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#D0FF35]/40 bg-[#14190C] text-[#D0FF35] font-mono text-[10px] uppercase tracking-[0.14em]">
            <span>Resolved Via</span>
            <ArrowRight className="w-3 h-3 rotate-90" />
          </div>
        </div>
      )}

      {solutionSummary && (
        <div
          onMouseEnter={() => setHoveredSide("solution")}
          onMouseLeave={() => setHoveredSide(null)}
          className={`${
            bothPresent ? "lg:col-span-5" : ""
          } rounded-2xl border p-6 sm:p-8 space-y-4 transition-colors duration-300 ${
            hoveredSide === "solution"
              ? "bg-[#151A0D] border-[#D0FF35]"
              : "bg-[#F4F4F0] text-[#0C0C0C] border-black/10"
          }`}
        >
          <div
            className={`flex flex-wrap items-center justify-between gap-2 border-b pb-3.5 ${
              hoveredSide === "solution" ? "border-white/12" : "border-black/10"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  hoveredSide === "solution"
                    ? "bg-[#D0FF35] text-[#0C0C0C]"
                    : "bg-[#0C0C0C] text-[#D0FF35]"
                }`}
              >
                <Wrench className="size-4" aria-hidden="true" />
              </div>
              <h3
                className={`font-heading text-lg font-bold ${
                  hoveredSide === "solution" ? "text-white" : "text-[#0C0C0C]"
                }`}
              >
                {solutionType === "proposed"
                  ? "Proposed Solution"
                  : "Implemented Solution"}
              </h3>
            </div>
            <span
              className={`rounded-full px-3 py-0.5 font-mono text-[10px] uppercase font-semibold ${
                hoveredSide === "solution"
                  ? "border border-[#D0FF35]/40 bg-[#D0FF35]/15 text-[#D0FF35]"
                  : "bg-[#0C0C0C] text-[#D0FF35]"
              }`}
            >
              {solutionType === "proposed" ? "Proposed" : "Implemented"}
            </span>
          </div>
          <p
            className={`font-body text-sm sm:text-base leading-relaxed ${
              hoveredSide === "solution" ? "text-white/85" : "text-[#353430]"
            }`}
          >
            {solutionSummary}
          </p>
        </div>
      )}
    </div>
  );
}
