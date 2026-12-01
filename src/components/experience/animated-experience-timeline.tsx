"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Layers, MapPin, TrendingUp } from "lucide-react";

import { useAnimationSettings } from "@/components/providers/animation-provider";
import { MOTION_DISTANCES, MOTION_DURATIONS, MOTION_EASES, MOTION_STAGGER } from "@/config/motion";
import type { EmployerExperience } from "@/data/experience";
import { gsap, useGSAP } from "@/lib/gsap";

export interface TimelineProjectSummary {
  slug: string;
  title: string;
  kindLabel: string;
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
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const { shouldReduceMotion } = useAnimationSettings();

  useGSAP(
    () => {
      const container = containerRef.current;
      const line = lineRef.current;
      if (!container || shouldReduceMotion) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (line) {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: MOTION_EASES.gsap.none,
              scrollTrigger: {
                trigger: container,
                start: "top 75%",
                end: "bottom 75%",
                scrub: 0.5,
              },
            }
          );
        }

        const articles = gsap.utils.toArray<HTMLElement>("[data-timeline-card]", container);
        articles.forEach((article) => {
          gsap.from(article, {
            y: MOTION_DISTANCES.md,
            opacity: 0,
            duration: MOTION_DURATIONS.reveal,
            ease: MOTION_EASES.gsap.out,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: article,
              start: "top 86%",
              once: false,
            },
          });

          const bullets = article.querySelectorAll("[data-timeline-bullet]");
          if (bullets.length > 0) {
            gsap.from(bullets, {
              x: -10,
              opacity: 0,
              duration: 0.45,
              stagger: MOTION_STAGGER.tight,
              ease: MOTION_EASES.gsap.out,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: article,
                start: "top 82%",
                once: false,
              },
            });
          }

          const techChips = article.querySelectorAll("[data-timeline-tech]");
          if (techChips.length > 0) {
            gsap.from(techChips, {
              scale: 0.92,
              opacity: 0,
              duration: 0.35,
              stagger: 0.03,
              ease: MOTION_EASES.gsap.out,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: article,
                start: "top 78%",
                once: false,
              },
            });
          }
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [shouldReduceMotion, items.length] }
  );

  return (
    <div ref={containerRef} className="relative space-y-12 sm:space-y-16 md:pl-10">
      {/* Static base vertical guide track */}
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-3 hidden w-px bg-white/10 md:block"
      />
      {/* Progressive animated lime vertical progress line */}
      <div
        ref={lineRef}
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-3 hidden w-px origin-top bg-gradient-to-b from-[#D0FF35] via-[#D0FF35]/70 to-[#D0FF35]/20 md:block"
      />

      {items.map(({ employer, companyDuration, roleDurations, projects }, index) => (
        <article key={employer.id} data-timeline-card className="relative">
          {/* Timeline Node Badge with Reverse Index */}
          <div
            aria-hidden="true"
            className="absolute top-8 -left-10 hidden size-7 items-center justify-center rounded-full border border-white/20 bg-[#0C0C0C] text-[#D0FF35] font-mono text-xs font-bold md:flex"
          >
            0{items.length - index}
          </div>

          {/* Editorial Unboxed Employer Block */}
          <div className="relative rounded-2xl border border-white/10 bg-white/[0.02] hover:border-white/20 transition-all duration-300 p-6 sm:p-8 lg:p-10 space-y-8">
            {/* Header: Company, Location, Duration */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-white/10 pb-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#D0FF35] font-semibold">
                    EMPLOYER // 0{items.length - index}
                  </span>
                  {employer.progressionNote ? (
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-white/50">
                      <TrendingUp className="size-3 text-[#D0FF35]" />
                      {employer.progressionNote}
                    </span>
                  ) : null}
                </div>

                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                  {employer.company}
                </h2>

                <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-white/60">
                  {employer.location ? (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5 text-[#D0FF35]" />
                      {employer.location}
                    </span>
                  ) : null}
                </div>
              </div>

              {/* Duration Pill */}
              <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-end">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D0FF35]/30 bg-[#D0FF35]/10 px-4 py-1.5 font-mono text-xs font-semibold text-[#D0FF35]">
                  <span>{companyDuration}</span>
                </div>
                <span className="font-mono text-xs text-white/50">
                  {employer.totalPeriod}
                </span>
              </div>
            </div>

            {/* Roles & Highlights */}
            <div className="space-y-6">
              {employer.roles.map((role) => (
                <div
                  key={role.id}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-white">
                      {role.title}
                    </h3>

                    <div className="flex items-center gap-2 font-mono text-xs text-white/60">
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
                        data-timeline-bullet
                        className="flex items-start gap-3 font-body text-xs sm:text-sm text-white/70 leading-relaxed"
                      >
                        <span className="size-1.5 rounded-full bg-[#D0FF35] mt-1.5 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Technologies Applied */}
            <div className="border-t border-white/10 pt-6 space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-white/40 font-semibold block">
                TECHNOLOGIES &amp; STACK UTILIZED
              </span>
              <div className="flex flex-wrap gap-2">
                {employer.technologies.map((tech) => (
                  <span
                    key={tech}
                    data-timeline-tech
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Associated Production Systems */}
            {projects.length > 0 ? (
              <div className="border-t border-white/10 pt-6 space-y-3">
                <span className="font-mono text-xs uppercase tracking-widest text-[#D0FF35] font-semibold block">
                  ASSOCIATED PUBLISHED SYSTEMS
                </span>
                <div className="flex flex-wrap gap-3">
                  {projects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs text-white hover:bg-[#D0FF35] hover:text-[#0C0C0C] hover:border-[#D0FF35] transition-all"
                    >
                      <Layers className="size-3.5 text-[#D0FF35] group-hover:text-[#0C0C0C]" />
                      <span className="font-semibold">{project.title}</span>
                      <span className="text-white/50 group-hover:text-[#0C0C0C]/60 text-[10px]">
                        ({project.kindLabel})
                      </span>
                      <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
