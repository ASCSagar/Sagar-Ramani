"use client";

import type { PointerEvent } from "react";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

import { MagneticButton } from "@/components/animations/magnetic-button";
import { useAnimationSettings } from "@/components/providers/animation-provider";
import { cn } from "@/lib/utils";

export function ExperienceCTA() {
  const { shouldReduceMotion } = useAnimationSettings();

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--spotlight-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--spotlight-y", `${event.clientY - rect.top}px`);
  };

  return (
    <section className="relative z-10 w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-[2.5vw]">
      <div
        onPointerMove={handlePointerMove}
        className={cn(
          "group/expcta relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 p-7 sm:p-10 rounded-2xl border border-white/12 bg-white/[0.02] hover:border-[#D0FF35]/50 transition-colors duration-300 overflow-hidden",
          "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300",
          "before:[background:radial-gradient(520px_circle_at_var(--spotlight-x,50%)_var(--spotlight-y,50%),rgba(208,255,55,0.10),transparent_70%)]"
        )}
      >
        {/* Expanding Ambient Glow Orb */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 size-48 rounded-full bg-[#D0FF35]/10 blur-3xl scale-75 opacity-0 transition-all duration-700 group-hover/expcta:scale-[2.8] group-hover/expcta:opacity-100"
        />

        {/* Animated Top Hairline Sweep */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-[#D0FF35] via-[#D0FF35]/60 to-transparent transition-transform duration-700 group-hover/expcta:scale-x-100"
        />

        <div className="relative z-10 space-y-1.5 text-center lg:text-left">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#D0FF35] font-semibold block">
            NEXT // SYSTEMS &amp; CREDENTIALS
          </span>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-white group-hover/expcta:text-[#D0FF35] transition-colors">
            Explore the Systems Built Across These Roles
          </h3>
          <p className="font-body text-xs sm:text-sm text-white/70">
            Browse the filterable project catalog or review role-tailored résumés.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton strength={0.28}>
            <Link
              href="/projects"
              className="group/btn inline-flex items-center gap-2.5 rounded-full bg-[#D0FF35] px-7 py-3.5 font-mono text-xs font-bold text-[#0C0C0C] uppercase tracking-wider hover:bg-white transition-all duration-300 active:scale-95 shadow-[0_0_24px_rgba(208,255,55,0.2)]"
            >
              <span>Browse Projects</span>
              <span className="relative inline-flex size-4 overflow-hidden items-center justify-center">
                <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-5" />
                <ArrowRight className="size-4 absolute -translate-x-5 transition-transform duration-300 group-hover/btn:translate-x-0" />
              </span>
            </Link>
          </MagneticButton>

          <MagneticButton strength={0.28}>
            <Link
              href="/resume"
              className="group/res inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-6 py-3.5 font-mono text-xs font-medium text-white uppercase tracking-wide hover:border-[#D0FF35]/60 hover:text-[#D0FF35] transition-all active:scale-95"
            >
              <FileText className="size-4 text-[#D0FF35] transition-transform duration-300 group-hover/res:-translate-y-0.5" />
              <span>View Résumé</span>
            </Link>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
