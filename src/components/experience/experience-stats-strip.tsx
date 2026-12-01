"use client";

import { useRef } from "react";

import { useAnimationSettings } from "@/components/providers/animation-provider";
import { MOTION_EASES } from "@/config/motion";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface ExperienceStatItem {
  id: string;
  targetNumber: number;
  suffix?: string;
  label: string;
  sublabel: string;
  accent?: boolean;
}

export interface TrajectoryMilestone {
  id: string;
  step: string;
  title: string;
  company: string;
  year: string;
  employerId: string;
}

interface ExperienceStatsStripProps {
  stats: ExperienceStatItem[];
  trajectory: TrajectoryMilestone[];
}

export function ExperienceStatsStrip({ stats, trajectory }: ExperienceStatsStripProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const connectorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { shouldReduceMotion } = useAnimationSettings();

  useGSAP(
    () => {
      if (shouldReduceMotion) {
        stats.forEach((stat, idx) => {
          const el = numberRefs.current[idx];
          if (el) el.textContent = String(stat.targetNumber);
        });
        connectorRefs.current.forEach((el) => {
          if (el) gsap.set(el, { scaleX: 1 });
        });
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        stats.forEach((stat, idx) => {
          const el = numberRefs.current[idx];
          if (!el) return;
          const counter = { val: 0 };

          gsap.to(counter, {
            val: stat.targetNumber,
            duration: 1.05,
            delay: idx * 0.08,
            ease: MOTION_EASES.gsap.out,
            onUpdate: () => {
              el.textContent = String(Math.round(counter.val));
            },
            onComplete: () => {
              el.textContent = String(stat.targetNumber);
            },
          });
        });

        const activeConnectors = connectorRefs.current.filter((el): el is HTMLDivElement =>
          Boolean(el)
        );
        if (activeConnectors.length > 0) {
          gsap.fromTo(
            activeConnectors,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.45,
              stagger: 0.12,
              ease: MOTION_EASES.gsap.out,
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [shouldReduceMotion, stats.length, trajectory.length] }
  );

  const handleJump = (employerId: string) => {
    const target = document.getElementById(`employer-${employerId}`);
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <div ref={containerRef} className="space-y-6 border-t border-white/10 pt-6">
      {/* 4 Verified Animated Career Counters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, idx) => (
          <div key={stat.id} className="space-y-1">
            <span className="block text-white/40 uppercase tracking-widest font-mono text-[10px]">
              {stat.label}
            </span>
            <div className="flex items-baseline font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              <span
                ref={(el) => {
                  numberRefs.current[idx] = el;
                }}
                className={stat.accent ? "tabular-nums text-[#D0FF35]" : "tabular-nums text-white"}
              >
                {stat.targetNumber}
              </span>
              {stat.suffix ? (
                <span className="ml-0.5 font-mono text-lg text-[#D0FF35]">{stat.suffix}</span>
              ) : null}
            </div>
            <span className="block font-mono text-xs text-white/65">{stat.sublabel}</span>
          </div>
        ))}
      </div>

      {/* Chronological Career Trajectory Rail */}
      <div className="rounded-2xl border border-white/10 bg-black/55 backdrop-blur-sm p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest text-white/50">
          <span className="inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[#D0FF35]" />
            <span>CHRONOLOGICAL CAREER TRAJECTORY</span>
          </span>
          <span className="rounded-full border border-[#D0FF35]/30 bg-[#D0FF35]/10 px-2.5 py-0.5 text-[#D0FF35] font-semibold">
            2022 → 2026
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-0">
          {trajectory.map((step, idx) => {
            const isLatest = idx === trajectory.length - 1;
            const hasNext = idx < trajectory.length - 1;

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleJump(step.employerId)}
                className="group text-left flex flex-col gap-2.5 rounded-xl p-3 lg:px-3 lg:py-2 hover:bg-white/[0.04] transition-colors cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[#D0FF35]"
              >
                {/* Top Node + Segmented Connecting Track (never overlaps text) */}
                <div className="flex items-center w-full gap-2">
                  <span
                    className={cn(
                      "flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] font-bold transition-all duration-300",
                      isLatest
                        ? "border-[#D0FF35] bg-[#D0FF35] text-[#0C0C0C] shadow-[0_0_14px_rgba(208,255,55,0.45)]"
                        : "border-white/25 bg-[#0C0C0C] text-white/80 group-hover:border-[#D0FF35] group-hover:text-[#D0FF35]"
                    )}
                  >
                    {step.step}
                  </span>

                  {/* Segmented Connecting Line strictly between nodes */}
                  {hasNext ? (
                    <div className="hidden lg:block relative h-px flex-1 bg-white/15 overflow-hidden">
                      <div
                        ref={(el) => {
                          connectorRefs.current[idx] = el;
                        }}
                        className="h-full w-full origin-left bg-gradient-to-r from-[#D0FF35]/70 to-[#D0FF35]"
                      />
                    </div>
                  ) : (
                    <div className="hidden lg:flex items-center gap-1.5 pl-1">
                      <span className="size-1.5 rounded-full bg-[#D0FF35] animate-pulse" />
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#D0FF35]/80">
                        LATEST
                      </span>
                    </div>
                  )}
                </div>

                {/* Role Metadata Below Line (100% Unobstructed & Crisp) */}
                <div className="space-y-1 pr-2">
                  <span className="inline-block font-mono text-[10px] tracking-wider text-white/50">
                    {step.year}
                  </span>
                  <p
                    className={cn(
                      "font-heading text-xs sm:text-[13px] font-bold leading-snug transition-colors",
                      isLatest
                        ? "text-[#D0FF35]"
                        : "text-white group-hover:text-[#D0FF35]"
                    )}
                  >
                    {step.title}
                  </p>
                  <p className="font-mono text-[11px] text-white/55 truncate">
                    {step.company}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
