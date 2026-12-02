"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import { motion } from "motion/react";

import { useAnimationSettings } from "@/components/providers/animation-provider";
import { cn } from "@/lib/utils";

type RouteTarget = "home" | "projects" | null;

export function BrokenRouteExperience() {
  const { shouldReduceMotion } = useAnimationSettings();
  const [hoveredTarget, setHoveredTarget] = useState<RouteTarget>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setPointer({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  // Cursor-responsive broken endpoint coordinates inside SVG viewBox (900 x 150)
  const stubEndX = 415 + pointer.x * 26;
  const stubEndY = 76 + pointer.y * 20;
  const ctrlLeftX = 270 + pointer.x * 12;
  const ctrlLeftY = 76 - pointer.y * 14;

  // Target anchor coordinates matching left/right CTA alignment
  const homeTarget = { x: 255, y: 136 };
  const projectsTarget = { x: 645, y: 136 };

  const activeRouteLabel =
    hoveredTarget === "home"
      ? "RECONNECTING ROUTE -> /"
      : hoveredTarget === "projects"
      ? "RECONNECTING ROUTE -> /projects"
      : "404: NOT FOUND // SIGNAL SEVERED";

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-labelledby="not-found-heading"
      className="relative w-full min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center overflow-hidden bg-[#0C0C0C] text-[#FAF8F5] px-4 sm:px-6 lg:px-[2.5vw] py-12 select-none"
    >
      {/* Subtle architectural coordinate hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 1px, transparent 0)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* Scoped subtle glitch keyframe styles */}
      <style>{`
        @keyframes route-glitch-a {
          0%, 88%, 100% { transform: translate(0, 0); opacity: 0.22; }
          90% { transform: translate(-4px, 1px); opacity: 0.65; }
          92% { transform: translate(3px, -1px); opacity: 0.45; }
          94% { transform: translate(-2px, 0); opacity: 0.55; }
          96% { transform: translate(0, 0); opacity: 0.22; }
        }
        @keyframes route-glitch-b {
          0%, 84%, 100% { transform: translate(0, 0); opacity: 0.16; }
          86% { transform: translate(4px, -1px); opacity: 0.55; }
          88% { transform: translate(-3px, 2px); opacity: 0.35; }
          90% { transform: translate(2px, 0); opacity: 0.45; }
          92% { transform: translate(0, 0); opacity: 0.16; }
        }
        .nf-glitch-a {
          animation: route-glitch-a 4.8s steps(1, end) infinite;
        }
        .nf-glitch-b {
          animation: route-glitch-b 5.6s steps(1, end) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .nf-glitch-a,
          .nf-glitch-b {
            animation: none !important;
          }
        }
      `}</style>

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Live Telemetry Route Status Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.03] font-mono text-[11px] uppercase tracking-[0.2em]">
          <span
            className={cn(
              "size-2 rounded-full transition-colors duration-300",
              hoveredTarget ? "bg-[#D0FF35]" : "bg-[#D0FF35]/70 animate-pulse"
            )}
          />
          <span
            className={cn(
              "transition-colors duration-200 font-semibold",
              hoveredTarget ? "text-[#D0FF35]" : "text-white/75"
            )}
          >
            {activeRouteLabel}
          </span>
        </div>

        {/* Oversized 404 Typography with Subtle Digital Glitch Layers */}
        <div
          className="relative mt-4 sm:mt-6 flex items-center justify-center"
          aria-hidden="true"
        >
          {/* Neon Lime Slice Glitch Echo */}
          <span
            className={cn(
              "pointer-events-none absolute inset-0 font-display text-[clamp(6.25rem,23vw,15.5rem)] font-bold tracking-[-0.06em] leading-[0.88] text-[#D0FF35]",
              !shouldReduceMotion && "nf-glitch-a"
            )}
            style={{
              clipPath: "inset(18% 0 46% 0)",
              transform: shouldReduceMotion
                ? undefined
                : `translate(${(pointer.x * 5).toFixed(1)}px, ${(pointer.y * 3).toFixed(1)}px)`,
            }}
          >
            404
          </span>

          {/* Secondary Scan Echo */}
          <span
            className={cn(
              "pointer-events-none absolute inset-0 font-display text-[clamp(6.25rem,23vw,15.5rem)] font-bold tracking-[-0.06em] leading-[0.88] text-white/30",
              !shouldReduceMotion && "nf-glitch-b"
            )}
            style={{
              clipPath: "inset(58% 0 12% 0)",
              transform: shouldReduceMotion
                ? undefined
                : `translate(${(-pointer.x * 5).toFixed(1)}px, ${(-pointer.y * 3).toFixed(1)}px)`,
            }}
          >
            404
          </span>

          {/* Crisp Primary 404 Glyph */}
          <span className="relative font-display text-[clamp(6.25rem,23vw,15.5rem)] font-bold tracking-[-0.06em] leading-[0.88] text-[#FAF8F5]">
            404
          </span>
        </div>

        {/* Readable Static Copy (Zero text reveal / masking / fading) */}
        <div className="mt-4 sm:mt-6 space-y-3 max-w-xl">
          <h1
            id="not-found-heading"
            className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Page Could Not Be Found
          </h1>
          <p className="font-body text-sm sm:text-base leading-relaxed text-white/70">
            The route or project case study you requested does not exist, has
            moved, or is currently held in draft pending verification.
          </p>
        </div>

        {/* Interactive Cursor-Responsive Broken Navigation Path */}
        <div className="w-full max-w-3xl mt-4 sm:mt-6" aria-hidden="true">
          <svg
            viewBox="0 0 900 150"
            className="w-full h-24 sm:h-32 overflow-visible"
            fill="none"
          >
            {/* Left incoming broken route segment (responds dynamically to cursor) */}
            <path
              d={`M 70 76 C 170 76, ${ctrlLeftX} ${ctrlLeftY}, ${stubEndX} ${stubEndY}`}
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d={`M 70 76 C 170 76, ${ctrlLeftX} ${ctrlLeftY}, ${stubEndX} ${stubEndY}`}
              stroke="#D0FF35"
              strokeWidth="2"
              strokeDasharray="6 8"
              strokeLinecap="round"
              strokeOpacity={hoveredTarget ? 0.9 : 0.45}
            />

            {/* Severed stub spark & broken gap ring */}
            <circle
              cx="70"
              cy="76"
              r="5"
              fill="#0C0C0C"
              stroke="#D0FF35"
              strokeWidth="2"
            />
            <circle
              cx={stubEndX}
              cy={stubEndY}
              r={hoveredTarget ? 4.5 : 6}
              fill={hoveredTarget ? "#D0FF35" : "#0C0C0C"}
              stroke="#D0FF35"
              strokeWidth="2"
            />

            {/* Right dormant continuation trace (when not hovering destinations) */}
            <path
              d={`M ${485 + pointer.x * 16} ${76 - pointer.y * 14} C 610 76, 720 76, 830 76`}
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.75"
              strokeDasharray="5 9"
              strokeLinecap="round"
            />
            <circle
              cx="830"
              cy="76"
              r="4.5"
              fill="#0C0C0C"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.5"
            />

            {/* Reconnection Curve toward HOME (/) */}
            <motion.path
              d={`M ${stubEndX} ${stubEndY} C ${stubEndX - 40} ${stubEndY + 46}, ${homeTarget.x + 55} ${homeTarget.y - 24}, ${homeTarget.x} ${homeTarget.y}`}
              stroke="#D0FF35"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={false}
              animate={{
                pathLength: hoveredTarget === "home" ? 1 : 0,
                opacity: hoveredTarget === "home" ? 1 : 0,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.34,
                ease: "easeOut",
              }}
            />
            <circle
              cx={homeTarget.x}
              cy={homeTarget.y}
              r={hoveredTarget === "home" ? 5 : 3.5}
              fill={hoveredTarget === "home" ? "#D0FF35" : "rgba(255,255,255,0.2)"}
            />

            {/* Reconnection Curve toward PROJECTS (/projects) */}
            <motion.path
              d={`M ${stubEndX} ${stubEndY} C ${stubEndX + 85} ${stubEndY - 12}, ${projectsTarget.x - 50} ${projectsTarget.y - 44}, ${projectsTarget.x} ${projectsTarget.y}`}
              stroke="#D0FF35"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={false}
              animate={{
                pathLength: hoveredTarget === "projects" ? 1 : 0,
                opacity: hoveredTarget === "projects" ? 1 : 0,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.34,
                ease: "easeOut",
              }}
            />
            <circle
              cx={projectsTarget.x}
              cy={projectsTarget.y}
              r={hoveredTarget === "projects" ? 5 : 3.5}
              fill={
                hoveredTarget === "projects"
                  ? "#D0FF35"
                  : "rgba(255,255,255,0.2)"
              }
            />
          </svg>
        </div>

        {/* Preserved Navigation Links (Reconnecting Broken Path on Hover/Focus) */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            onMouseEnter={() => setHoveredTarget("home")}
            onMouseLeave={() => setHoveredTarget(null)}
            onFocus={() => setHoveredTarget("home")}
            onBlur={() => setHoveredTarget(null)}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#D0FF35] px-7 py-3.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0C0C0C] transition-colors duration-200 hover:bg-white"
          >
            <ArrowLeft
              className="size-4 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Return to Home</span>
          </Link>

          <Link
            href="/projects"
            onMouseEnter={() => setHoveredTarget("projects")}
            onMouseLeave={() => setHoveredTarget(null)}
            onFocus={() => setHoveredTarget("projects")}
            onBlur={() => setHoveredTarget(null)}
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-transparent px-7 py-3.5 font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-white transition-colors duration-200 hover:border-[#D0FF35] hover:text-[#D0FF35]"
          >
            <Layers
              className="size-4 transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            />
            <span>Explore Projects</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
