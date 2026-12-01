"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers, MapPin, TrendingUp } from "lucide-react";

import { MagneticButton } from "@/components/animations/magnetic-button";
import { useAnimationSettings } from "@/components/providers/animation-provider";
import { MOTION_EASES } from "@/config/motion";
import type { EmployerExperience } from "@/data/experience";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface TimelineProjectSummary {
  slug: string;
  title: string;
  kindLabel: string;
  category: string;
  shortDescription: string;
  technologies: string[];
  industry?: string;
}

export interface TimelineEmployerItem {
  employer: EmployerExperience;
  companyDuration: string;
  roleDurations: Record<string, string>;
  projects: TimelineProjectSummary[];
}

interface AnimatedExperienceTimelineProps {
  items: TimelineEmployerItem[];
}

export function AnimatedExperienceTimeline({ items }: AnimatedExperienceTimelineProps) {
  const sectionWrapperRef = useRef<HTMLDivElement>(null);
  const timelineTrackRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const articleRefs = useRef<(HTMLElement | null)[]>([]);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardSurfaceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const navButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const navDotRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [selectedProjects, setSelectedProjects] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const item of items) {
      if (item.projects[0]) {
        initial[item.employer.id] = item.projects[0].slug;
      }
    }
    return initial;
  });

  const { shouldReduceMotion } = useAnimationSettings();

  useGSAP(
    () => {
      const track = timelineTrackRef.current;
      const line = lineRef.current;
      if (!track || !line) return;

      if (shouldReduceMotion) {
        gsap.set(line, { scaleY: 1 });
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Bidirectional Timeline Progress Line + Glowing Nodes + Sticky Nav + Card Highlight Sync
        ScrollTrigger.create({
          trigger: track,
          start: "top 72%",
          end: "bottom 72%",
          scrub: 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(line, { scaleY: self.progress });

            const trackHeight = track.offsetHeight;
            const filledHeight = self.progress * trackHeight;

            // Determine active company index cleanly
            let activeIdx = 0;
            articleRefs.current.forEach((article, idx) => {
              if (!article) return;
              const topThreshold = article.offsetTop + 40;
              if (filledHeight >= topThreshold - 80) {
                activeIdx = idx;
              }
            });

            articleRefs.current.forEach((article, idx) => {
              const node = nodeRefs.current[idx];
              const card = cardSurfaceRefs.current[idx];
              const navBtn = navButtonRefs.current[idx];
              const navDot = navDotRefs.current[idx];
              if (!article || !node || !card) return;

              const nodeReached = filledHeight >= article.offsetTop + 20;
              const isCurrent = idx === activeIdx;

              // Glowing active nodes along timeline
              node.classList.toggle("border-[#D0FF35]", nodeReached);
              node.classList.toggle("bg-[#D0FF35]/20", nodeReached);
              node.classList.toggle("shadow-[0_0_20px_rgba(208,255,55,0.45)]", nodeReached);
              node.classList.toggle("border-white/20", !nodeReached);

              // Active border highlighting on company cards (never dims content)
              card.classList.toggle("border-[#D0FF35]/50", isCurrent);
              card.classList.toggle("bg-[#D0FF35]/[0.025]", isCurrent);
              card.classList.toggle("border-white/10", !isCurrent);

              // Sticky sidebar active state sync
              if (navBtn && navDot) {
                navBtn.classList.toggle("border-[#D0FF35]/55", isCurrent);
                navBtn.classList.toggle("bg-[#D0FF35]/[0.06]", isCurrent);
                navBtn.classList.toggle("border-white/10", !isCurrent);
                navDot.classList.toggle("bg-[#D0FF35]", isCurrent);
                navDot.classList.toggle("shadow-[0_0_10px_rgba(208,255,55,0.65)]", isCurrent);
                navDot.classList.toggle("bg-white/25", !isCurrent);
              }
            });
          },
        });

        // 2. Subtle Scroll-Responsive Card Depth (scale only, zero opacity hiding or overlap)
        cardSurfaceRefs.current.forEach((card) => {
          if (!card) return;
          gsap.fromTo(
            card,
            { scale: 0.988 },
            {
              scale: 1,
              ease: MOTION_EASES.gsap.none,
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                end: "top 45%",
                scrub: 0.45,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionWrapperRef, dependencies: [shouldReduceMotion, items.length] }
  );

  const handleCompanySelect = (employerId: string) => {
    const el = document.getElementById(`employer-${employerId}`);
    if (el) {
      el.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <div
      ref={sectionWrapperRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
    >
      {/* Sticky Left Company Navigation */}
      <aside
        aria-label="Company timeline navigation"
        className="lg:col-span-3 lg:sticky lg:top-28 space-y-3 z-20"
      >
        <div className="flex items-center gap-2 pb-2 border-b border-white/10">
          <span className="size-1.5 rounded-full bg-[#D0FF35]" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-white/55 font-semibold">
            COMPANY INDEX
          </span>
        </div>

        <nav className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
          {items.map(({ employer, companyDuration }, index) => (
            <button
              key={employer.id}
              ref={(el) => {
                navButtonRefs.current[index] = el;
              }}
              type="button"
              onClick={() => handleCompanySelect(employer.id)}
              className="group w-full text-left rounded-xl border border-white/10 bg-white/[0.02] p-3.5 hover:border-[#D0FF35]/45 transition-all duration-300 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#D0FF35]"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-mono text-[10px] font-bold text-[#D0FF35]">
                  0{items.length - index}
                </span>
                <span
                  ref={(el) => {
                    navDotRefs.current[index] = el;
                  }}
                  className="size-2 rounded-full bg-white/25 transition-all duration-300"
                />
              </div>
              <p className="font-heading text-sm font-bold text-white group-hover:text-[#D0FF35] transition-colors truncate">
                {employer.company}
              </p>
              <div className="mt-1 flex items-center justify-between gap-2 font-mono text-[10px] text-white/55">
                <span className="truncate">{companyDuration}</span>
                <span>{employer.roles.length} roles</span>
              </div>
            </button>
          ))}
        </nav>
      </aside>

      {/* Chronological Timeline Content */}
      <div
        ref={timelineTrackRef}
        className="lg:col-span-9 relative space-y-12 sm:space-y-14 md:pl-10"
      >
        {/* Static base vertical guide track */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-3 hidden w-px bg-white/10 md:block"
        />
        {/* Progressive animated lime vertical progress line */}
        <div
          ref={lineRef}
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-3 hidden w-px origin-top scale-y-0 bg-gradient-to-b from-[#D0FF35] via-[#D0FF35]/80 to-[#D0FF35]/20 md:block"
        />

        {items.map(({ employer, companyDuration, roleDurations, projects }, index) => {
          const activeSlug = selectedProjects[employer.id] ?? projects[0]?.slug;
          const activeProject =
            projects.find((p) => p.slug === activeSlug) ?? projects[0] ?? null;

          return (
            <article
              key={employer.id}
              id={`employer-${employer.id}`}
              ref={(el) => {
                articleRefs.current[index] = el;
              }}
              className="relative scroll-mt-28"
            >
              {/* Glowing Timeline Node Badge */}
              <div
                ref={(el) => {
                  nodeRefs.current[index] = el;
                }}
                aria-hidden="true"
                className="absolute top-8 -left-10 hidden size-7 items-center justify-center rounded-full border border-white/20 bg-[#0C0C0C] text-[#D0FF35] font-mono text-xs font-bold transition-all duration-300 md:flex"
              >
                0{items.length - index}
              </div>

              {/* Company Card with Active Border Highlighting & Subtle Depth */}
              <div
                ref={(el) => {
                  cardSurfaceRefs.current[index] = el;
                }}
                className="relative rounded-2xl border border-white/10 bg-white/[0.02] transition-colors duration-300 p-6 sm:p-8 lg:p-9 space-y-7 will-change-transform"
              >
                {/* Header: Company, Location, Duration */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-white/10 pb-6">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs uppercase tracking-widest text-[#D0FF35] font-semibold">
                        EMPLOYER // 0{items.length - index}
                      </span>
                      {employer.progressionNote ? (
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white/65">
                          <TrendingUp className="size-3.5 text-[#D0FF35]" />
                          {employer.progressionNote}
                        </span>
                      ) : null}
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                      {employer.company}
                    </h2>

                    {employer.location ? (
                      <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-white/65">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="size-3.5 text-[#D0FF35]" />
                          {employer.location}
                        </span>
                      </div>
                    ) : null}
                  </div>

                  {/* Duration Pill */}
                  <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-end">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#D0FF35]/35 bg-[#D0FF35]/10 px-4 py-1.5 font-mono text-xs font-semibold text-[#D0FF35]">
                      <span>{companyDuration}</span>
                    </div>
                    <span className="font-mono text-xs text-white/55">
                      {employer.totalPeriod}
                    </span>
                  </div>
                </div>

                {/* Designations with Animated Promotion Connectors */}
                <div className="space-y-2">
                  {employer.roles.map((role, roleIdx) => (
                    <div key={role.id}>
                      <div className="rounded-xl border border-white/10 bg-black/35 p-5 sm:p-6 space-y-4 hover:border-white/25 transition-colors">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                          <h3 className="font-heading text-lg sm:text-xl font-bold text-white">
                            {role.title}
                          </h3>

                          <div className="flex items-center gap-2 font-mono text-xs text-white/65">
                            <span className="text-[#D0FF35] font-medium">
                              {roleDurations[role.id]}
                            </span>
                            <span>·</span>
                            <span>{role.period}</span>
                          </div>
                        </div>

                        <ul className="space-y-2.5">
                          {role.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-3 font-body text-xs sm:text-sm text-white/75 leading-relaxed"
                            >
                              <span className="size-1.5 rounded-full bg-[#D0FF35] mt-1.5 shrink-0" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Animated Promotion Connector between consecutive roles inside the same company */}
                      {roleIdx < employer.roles.length - 1 ? (
                        <div
                          aria-hidden="true"
                          className="relative flex items-center justify-center py-2.5"
                        >
                          <div className="flex items-center gap-3">
                            <svg
                              viewBox="0 0 24 36"
                              className="h-7 w-5 text-[#D0FF35]"
                            >
                              <line
                                x1="12"
                                y1="34"
                                x2="12"
                                y2="4"
                                stroke="rgba(255,255,255,0.18)"
                                strokeWidth="1.5"
                              />
                              <line
                                x1="12"
                                y1="34"
                                x2="12"
                                y2="4"
                                stroke="#D0FF35"
                                strokeWidth="1.8"
                                className="exp-promo-flow"
                              />
                              <polyline
                                points="7,9 12,3 17,9"
                                fill="none"
                                stroke="#D0FF35"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D0FF35]/30 bg-[#D0FF35]/10 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#D0FF35]">
                              <TrendingUp className="size-3" />
                              <span>Promoted / Role Progression</span>
                            </span>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>

                {/* Technology Badges with Magnetic Hover & Interactive Glow */}
                <div className="border-t border-white/10 pt-6 space-y-3">
                  <span className="font-mono text-xs uppercase tracking-widest text-white/45 font-semibold block">
                    TECHNOLOGIES &amp; STACK UTILIZED
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {employer.technologies.map((tech) => (
                      <MagneticButton key={tech} strength={0.18}>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-white/85 transition-all duration-200 hover:border-[#D0FF35]/70 hover:bg-[#D0FF35]/12 hover:text-[#D0FF35] hover:shadow-[0_0_16px_rgba(208,255,55,0.22)] cursor-default">
                          <span className="size-1 rounded-full bg-[#D0FF35]/75" />
                          <span>{tech}</span>
                        </span>
                      </MagneticButton>
                    ))}
                  </div>
                </div>

                {/* Associated Published Systems: Interactive Project Previews, Animated Borders & Arrows */}
                {projects.length > 0 ? (
                  <div className="border-t border-white/10 pt-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-widest text-[#D0FF35] font-semibold">
                        ASSOCIATED PUBLISHED SYSTEMS
                      </span>
                      <span className="font-mono text-[10px] text-white/45 uppercase tracking-wider">
                        Hover or select a system to preview details
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {projects.map((project) => {
                        const isSelected = activeProject?.slug === project.slug;
                        return (
                          <MagneticButton key={project.slug} strength={0.14}>
                            <Link
                              href={`/projects/${project.slug}`}
                              onPointerEnter={() =>
                                setSelectedProjects((prev) => ({
                                  ...prev,
                                  [employer.id]: project.slug,
                                }))
                              }
                              onFocus={() =>
                                setSelectedProjects((prev) => ({
                                  ...prev,
                                  [employer.id]: project.slug,
                                }))
                              }
                              className={cn(
                                "group/proj inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs transition-all duration-200",
                                isSelected
                                  ? "border-[#D0FF35] bg-[#D0FF35] text-[#0C0C0C] shadow-[0_0_18px_rgba(208,255,55,0.25)]"
                                  : "border-white/20 bg-white/5 text-white hover:border-[#D0FF35]/70 hover:text-[#D0FF35]"
                              )}
                            >
                              <Layers
                                className={cn(
                                  "size-3.5",
                                  isSelected ? "text-[#0C0C0C]" : "text-[#D0FF35]"
                                )}
                              />
                              <span className="font-semibold">{project.title}</span>
                              <span
                                className={cn(
                                  "text-[10px]",
                                  isSelected ? "text-[#0C0C0C]/70" : "text-white/50"
                                )}
                              >
                                ({project.kindLabel})
                              </span>
                              <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover/proj:translate-x-0.5 group-hover/proj:-translate-y-0.5" />
                            </Link>
                          </MagneticButton>
                        );
                      })}
                    </div>

                    {/* Interactive Verified System Preview Panel */}
                    {activeProject ? (
                      <Link
                        href={`/projects/${activeProject.slug}`}
                        className="group/preview relative block rounded-xl border border-white/15 bg-black/55 p-5 transition-colors duration-300 hover:border-[#D0FF35]/60 overflow-hidden"
                      >
                        <svg
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 h-full w-full"
                        >
                          <rect
                            x="1"
                            y="1"
                            width="calc(100% - 2px)"
                            height="calc(100% - 2px)"
                            rx="12"
                            ry="12"
                            fill="none"
                            stroke="#D0FF35"
                            strokeWidth="1.25"
                            pathLength={1}
                            className="about-border-trace-rect opacity-0 group-hover/preview:opacity-100"
                          />
                        </svg>

                        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="space-y-1.5 max-w-2xl">
                            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                              <span className="text-[#D0FF35] font-semibold">
                                {activeProject.category}
                              </span>
                              <span className="text-white/30">·</span>
                              <span className="text-white/55">{activeProject.kindLabel}</span>
                              {activeProject.industry ? (
                                <>
                                  <span className="text-white/30">·</span>
                                  <span className="text-white/55">{activeProject.industry}</span>
                                </>
                              ) : null}
                            </div>

                            <h4 className="font-heading text-base font-bold text-white group-hover/preview:text-[#D0FF35] transition-colors">
                              {activeProject.title}
                            </h4>

                            <p className="font-body text-xs text-white/70 leading-relaxed">
                              {activeProject.shortDescription}
                            </p>

                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {activeProject.technologies.slice(0, 5).map((t) => (
                                <span
                                  key={t}
                                  className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-white/75"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="shrink-0 inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#D0FF35] uppercase tracking-wider">
                            <span>Inspect Case Study</span>
                            <ArrowRight className="size-4 transition-transform duration-300 group-hover/preview:translate-x-1" />
                          </div>
                        </div>
                      </Link>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
