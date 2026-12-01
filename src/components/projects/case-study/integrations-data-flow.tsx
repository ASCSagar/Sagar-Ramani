"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowLeftRight, Puzzle } from "lucide-react";

interface IntegrationsDataFlowProps {
  projectTitle: string;
  integrations: string[];
}

export function IntegrationsDataFlow({
  projectTitle,
  integrations,
}: IntegrationsDataFlowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [inView, setInView] = useState(true);
  const [activeIndex, setActiveIndex] = useState<number>(0);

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

  if (integrations.length === 0) return null;

  const pausedClass = !inView || shouldReduceMotion ? "proj-preview-paused" : "";

  return (
    <div
      ref={containerRef}
      className={`rounded-2xl border border-white/10 bg-[#101010] p-6 sm:p-8 space-y-6 ${pausedClass}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#D0FF35]/12 border border-[#D0FF35]/35 flex items-center justify-center">
            <Puzzle className="size-4 text-[#D0FF35]" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-heading text-lg font-bold text-white">
              Third-Party Integrations
            </h3>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
              Conceptual API Connection Topology
            </p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full border border-white/10 bg-black/50 font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
          Conceptual Diagram
        </span>
      </div>

      {/* Interactive Hub-and-Spoke Conceptual API Flow */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Core System Node */}
        <div className="md:col-span-4 p-4 rounded-xl border border-[#D0FF35]/55 bg-[#151A0D] space-y-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D0FF35]">
            Core Application
          </span>
          <p className="font-heading text-base font-bold text-white">
            {projectTitle}
          </p>
          <p className="font-mono text-[11px] text-white/60">
            Active Channel:{" "}
            <span className="text-[#D0FF35]">
              {integrations[activeIndex] ?? integrations[0]}
            </span>
          </p>
        </div>

        {/* Animated Bidirectional API Channel */}
        <div
          aria-hidden="true"
          className="md:col-span-2 flex md:flex-col items-center justify-center py-1"
        >
          <svg
            viewBox="0 0 120 36"
            className="hidden md:block w-full h-9"
            fill="none"
          >
            <line
              x1="4"
              y1="18"
              x2="116"
              y2="18"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.5"
            />
            <line
              x1="4"
              y1="18"
              x2="116"
              y2="18"
              stroke="#D0FF35"
              strokeWidth="2"
              className="proj-stream-line"
            />
          </svg>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/12 bg-black/50 font-mono text-[9px] uppercase tracking-[0.14em] text-[#D0FF35]">
            <ArrowLeftRight className="w-3 h-3" />
            API Sync
          </span>
        </div>

        {/* Verified Integration Endpoints */}
        <div className="md:col-span-6 space-y-2.5">
          {integrations.map((integration, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <button
                key={integration}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                className={`w-full text-left flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-all duration-300 cursor-default ${
                  isSelected
                    ? "bg-[#191E10] border-[#D0FF35] translate-x-1"
                    : "bg-black/45 border-white/10 hover:border-white/25"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      isSelected ? "bg-[#D0FF35] proj-packet-anim" : "bg-white/30"
                    }`}
                  />
                  <span className="font-mono text-xs sm:text-sm text-[#FAF8F5] truncate">
                    {integration}
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/45 shrink-0">
                  Integrated
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
