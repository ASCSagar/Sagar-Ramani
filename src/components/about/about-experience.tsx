"use client";

import { useMemo, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, GraduationCap, Mail, ShieldCheck } from "lucide-react";

import { MagneticButton } from "@/components/animations/magnetic-button";
import { AboutHeroGeometry } from "@/components/about/about-hero-geometry";
import { PillarAnimatedIcon } from "@/components/about/pillar-animated-icon";
import { TiltCard } from "@/components/effects/spotlight-card";
import { useAnimationSettings } from "@/components/providers/animation-provider";
import { GitHubIcon, LinkedInIcon } from "@/components/shared/social-icons";
import { MOTION_EASES } from "@/config/motion";
import type { EducationEntry } from "@/data/education";
import type { ProfileData } from "@/data/profile";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface AboutStatMetric {
  id: string;
  targetNumber: number;
  decimals: number;
  suffix: string;
  label: string;
  detail: string;
}

interface AboutExperienceProps {
  profile: ProfileData;
  education: EducationEntry[];
  totalTenure: string;
  email: string;
  social: {
    linkedin: string;
    github: string;
  };
  stats: AboutStatMetric[];
}

interface CapabilityEdge {
  id: string;
  d: string;
  nodes: [number, number]; // cards connected to this cable (or hub)
}

const CAPABILITY_EDGES: CapabilityEdge[] = [
  { id: "top-bridge", d: "M 240 118 C 400 72, 600 72, 760 118", nodes: [0, 1] },
  { id: "bottom-bridge", d: "M 240 362 C 400 408, 600 408, 760 362", nodes: [2, 3] },
  { id: "left-conduit", d: "M 225 135 C 185 215, 185 265, 225 345", nodes: [0, 2] },
  { id: "right-conduit", d: "M 775 135 C 815 215, 815 265, 775 345", nodes: [1, 3] },
  { id: "hub-0", d: "M 240 125 L 500 240", nodes: [0, -1] },
  { id: "hub-1", d: "M 760 125 L 500 240", nodes: [1, -1] },
  { id: "hub-2", d: "M 240 355 L 500 240", nodes: [2, -1] },
  { id: "hub-3", d: "M 760 355 L 500 240", nodes: [3, -1] },
];

export function AboutExperience({
  profile,
  education,
  totalTenure,
  email,
  social,
  stats,
}: AboutExperienceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const storySectionRef = useRef<HTMLElement>(null);
  const portraitParallaxRef = useRef<HTMLDivElement>(null);
  const portraitCardDepthRef = useRef<HTMLDivElement>(null);
  const storyProgressBarRef = useRef<HTMLDivElement>(null);

  const statsContainerRef = useRef<HTMLDivElement>(null);
  const counterNumberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const pillarsSectionRef = useRef<HTMLElement>(null);
  const strengthsSectionRef = useRef<HTMLElement>(null);

  const educationTimelineRef = useRef<HTMLDivElement>(null);
  const educationLineRef = useRef<HTMLDivElement>(null);
  const educationNodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const educationCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const educationBoxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const educationAccentRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const nextCtaCardRef = useRef<HTMLDivElement>(null);

  const [hoveredStrengthIdx, setHoveredStrengthIdx] = useState<number | null>(null);
  const { shouldReduceMotion } = useAnimationSettings();

  const expertisePillars = useMemo(
    () => [
      {
        number: "01",
        title: "Full Stack Development",
        iconIndex: 0,
        content: profile.aboutNarrative.fullStackExpertise,
      },
      {
        number: "02",
        title: "Frontend Engineering",
        iconIndex: 1,
        content: profile.aboutNarrative.frontendExpertise,
      },
      {
        number: "03",
        title: "Backend & API Engineering",
        iconIndex: 2,
        content: profile.aboutNarrative.backendExpertise,
      },
      {
        number: "04",
        title: "Enterprise Applications",
        iconIndex: 3,
        content: profile.aboutNarrative.enterpriseExperience,
      },
      {
        number: "05",
        title: "AI Integration & Automation",
        iconIndex: 4,
        content: profile.aboutNarrative.aiAutomationExperience,
      },
      {
        number: "06",
        title: "Development Philosophy",
        iconIndex: 5,
        content: profile.aboutNarrative.developmentPhilosophy,
      },
    ],
    [profile.aboutNarrative]
  );

  const handleCardSpotlightMove = (event: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--spotlight-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--spotlight-y", `${event.clientY - rect.top}px`);
  };

  const handlePortraitDepthMove = (event: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget;
    const rect = box.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    box.style.setProperty("--depth-x", `${(nx * 14).toFixed(1)}px`);
    box.style.setProperty("--depth-y", `${(ny * 14).toFixed(1)}px`);
  };

  const handlePortraitDepthLeave = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget;
    box.style.setProperty("--depth-x", "0px");
    box.style.setProperty("--depth-y", "0px");
  };

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      if (shouldReduceMotion) {
        stats.forEach((stat, idx) => {
          const el = counterNumberRefs.current[idx];
          if (el) {
            el.textContent =
              stat.decimals > 0
                ? stat.targetNumber.toFixed(stat.decimals)
                : String(stat.targetNumber);
          }
        });
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Subtle bidirectional parallax on profile image (no clipping or slicing)
        if (portraitParallaxRef.current && storySectionRef.current) {
          gsap.fromTo(
            portraitParallaxRef.current,
            { yPercent: -3, scale: 1.07 },
            {
              yPercent: 3,
              scale: 1.07,
              ease: MOTION_EASES.gsap.none,
              scrollTrigger: {
                trigger: storySectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }

        // 2. Floating identity card subtle counter-parallax on scroll
        if (portraitCardDepthRef.current && storySectionRef.current) {
          gsap.fromTo(
            portraitCardDepthRef.current,
            { y: 6 },
            {
              y: -8,
              ease: MOTION_EASES.gsap.none,
              scrollTrigger: {
                trigger: storySectionRef.current,
                start: "top 80%",
                end: "bottom 40%",
                scrub: 0.7,
              },
            }
          );
        }

        // 3. Story progress bar synced smoothly to storytelling section scroll
        if (storyProgressBarRef.current && storySectionRef.current) {
          ScrollTrigger.create({
            trigger: storySectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: true,
            onUpdate: (self) => {
              if (storyProgressBarRef.current) {
                gsap.set(storyProgressBarRef.current, { scaleX: self.progress });
              }
            },
          });
        }

        // 4. Bidirectional Animated Statistics Counters
        if (statsContainerRef.current) {
          stats.forEach((stat, idx) => {
            const numEl = counterNumberRefs.current[idx];
            if (!numEl) return;

            ScrollTrigger.create({
              trigger: statsContainerRef.current,
              start: "top 90%",
              end: "top 55%",
              scrub: 0.45,
              onUpdate: (self) => {
                const value = self.progress * stat.targetNumber;
                numEl.textContent =
                  stat.decimals > 0
                    ? value.toFixed(stat.decimals)
                    : String(Math.round(value));
              },
            });
          });
        }

        // 5. Bidirectional Hairline Divider & Inner Rule Draws (graphical borders only)
        const hairlineSections = [pillarsSectionRef.current, strengthsSectionRef.current];
        hairlineSections.forEach((section) => {
          if (!section) return;
          const divider = section.querySelector<HTMLElement>("[data-section-divider]");
          if (divider) {
            gsap.fromTo(
              divider,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: MOTION_EASES.gsap.none,
                scrollTrigger: {
                  trigger: section,
                  start: "top 88%",
                  end: "top 58%",
                  scrub: 0.4,
                },
              }
            );
          }

          const innerRules = section.querySelectorAll<HTMLElement>("[data-inner-rule]");
          if (innerRules.length > 0) {
            gsap.fromTo(
              innerRules,
              { scaleX: 0 },
              {
                scaleX: 1,
                stagger: 0.08,
                ease: MOTION_EASES.gsap.none,
                scrollTrigger: {
                  trigger: innerRules[0],
                  start: "top 88%",
                  end: "top 58%",
                  scrub: 0.4,
                },
              }
            );
          }
        });

        // 6. Scroll-Driven Education Timeline Connecting Line, Glowing Nodes & Active Card Highlighting
        const timeline = educationTimelineRef.current;
        const line = educationLineRef.current;
        if (timeline && line) {
          ScrollTrigger.create({
            trigger: timeline,
            start: "top 75%",
            end: "bottom 70%",
            scrub: 0.45,
            onUpdate: (self) => {
              gsap.set(line, { scaleY: self.progress });

              const totalHeight = timeline.offsetHeight;
              const filledHeight = self.progress * totalHeight;

              educationCardRefs.current.forEach((card, idx) => {
                const node = educationNodeRefs.current[idx];
                const box = educationBoxRefs.current[idx];
                const accent = educationAccentRefs.current[idx];
                if (!card || !node || !box || !accent) return;

                const nodeThreshold = card.offsetTop + 28;
                const reached = filledHeight >= nodeThreshold - 24;

                node.classList.toggle("border-[#D0FF35]", reached);
                node.classList.toggle("bg-[#D0FF35]/20", reached);
                node.classList.toggle("text-[#D0FF35]", reached);
                node.classList.toggle("shadow-[0_0_20px_rgba(208,255,55,0.45)]", reached);
                node.classList.toggle("border-white/20", !reached);
                node.classList.toggle("text-white/40", !reached);

                box.classList.toggle("border-[#D0FF35]/55", reached);
                box.classList.toggle("bg-[#D0FF35]/[0.035]", reached);
                box.classList.toggle("border-white/10", !reached);

                accent.classList.toggle("scale-y-100", reached);
                accent.classList.toggle("scale-y-0", !reached);
              });
            },
          });
        }
      });

      return () => {
        mm.revert();
      };
    },
    { scope: rootRef, dependencies: [shouldReduceMotion, stats.length] }
  );

  return (
    <div ref={rootRef} className="relative w-full bg-[#0C0C0C] text-[#FAF8F5] select-none">
      {/* Subtle Ambient Background Engineering Grid (Purely decorative, non-blocking) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* 1. BIOGRAPHY & ENGINEERING PROFILE (With Mouse-Responsive 3D Abstract Geometry & Particles) */}
      <section className="relative z-10 w-full overflow-hidden border-b border-white/10 pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-[2.5vw]">
        <AboutHeroGeometry />

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-5 sm:gap-6">
          {/* Eyebrow Pill */}
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#D0FF35] animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-white/55 font-semibold">
              01 {"//"} BIOGRAPHY &amp; ENGINEERING PROFILE
            </span>
          </div>

          {/* Crisp, Unclipped Full-Contrast Display Headline */}
          <div className="max-w-4xl">
            <h1 className="font-display text-[clamp(2.25rem,5vw,4.75rem)] font-bold tracking-[-0.03em] text-white leading-[1.08]">
              Architecting Scalable Systems &amp; Modern Digital Experiences
            </h1>
            <p className="mt-4 font-body text-base sm:text-xl text-white/80 max-w-3xl leading-relaxed">
              {profile.headline}
            </p>
          </div>

          {/* Hairline Metadata Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-white/10 pt-5 font-mono text-xs text-white/70">
            <div>
              <span className="block text-white/40 uppercase tracking-widest text-[10px] mb-1">
                IDENTITY
              </span>
              <span className="text-white font-medium">{profile.name}</span>
            </div>
            <div>
              <span className="block text-white/40 uppercase tracking-widest text-[10px] mb-1">
                DESIGNATION
              </span>
              <span className="text-white font-medium">{profile.designation}</span>
            </div>
            <div>
              <span className="block text-white/40 uppercase tracking-widest text-[10px] mb-1">
                LOCATION
              </span>
              <span className="text-white font-medium">{profile.location}</span>
            </div>
            <div>
              <span className="block text-white/40 uppercase tracking-widest text-[10px] mb-1">
                EXPERIENCE
              </span>
              <span className="text-[#D0FF35] font-semibold">
                {profile.experience} ({totalTenure})
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXECUTIVE SUMMARY: LAYERED PORTRAIT DEPTH, FLOATING IDENTITY CARD, PARALLAX & COUNTERS */}
      <section
        ref={storySectionRef}
        className="relative z-10 w-full border-b border-white/10 py-12 sm:py-16 px-4 sm:px-6 lg:px-[2.5vw]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Layered Portrait Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <div
              onPointerMove={handlePortraitDepthMove}
              onPointerLeave={handlePortraitDepthLeave}
              className="group relative"
            >
              {/* Back Layer: Subtle Counter-Shifting Architectural Backing */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-3xl border border-[#D0FF35]/20 bg-[#D0FF35]/[0.02] transition-transform duration-300 ease-out"
                style={{
                  transform:
                    "translate3d(calc(var(--depth-x, 0px) * -0.55), calc(var(--depth-y, 0px) * -0.55), 0)",
                }}
              />

              {/* Middle Layer: Main Profile Portrait Frame with Parallax & Hover Color Transition */}
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#121212] shadow-2xl transition-colors duration-300 group-hover:border-[#D0FF35]/55">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden">
                  <div
                    ref={portraitParallaxRef}
                    className="relative h-full w-full will-change-transform"
                  >
                    <Image
                      src={profile.aboutImage}
                      alt={`${profile.name}, ${profile.designation}`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-top grayscale contrast-110 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                  />
                </div>
              </div>

              {/* Front Layer: Floating Identity Card (Layered forward depth + interactive shift) */}
              <div
                ref={portraitCardDepthRef}
                className="relative z-20 mx-3 -mt-14 overflow-hidden rounded-xl backdrop-blur-md bg-[#0E0E0E]/92 border border-white/20 shadow-[0_18px_40px_rgba(0,0,0,0.65)] transition-all duration-300 group-hover:border-[#D0FF35]/50"
                style={{
                  transform:
                    "translate3d(calc(var(--depth-x, 0px) * 0.65), calc(var(--depth-y, 0px) * 0.45), 0)",
                }}
              >
                <div className="p-3.5 sm:p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative size-11 shrink-0 overflow-hidden rounded-lg border border-[#D0FF35]/40">
                      <Image
                        src={profile.portraitImage}
                        alt={`${profile.name} portrait`}
                        fill
                        sizes="44px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-bold text-white truncate">
                        {profile.name}
                      </p>
                      <p className="font-mono text-[11px] text-white/70 truncate">
                        {profile.designation}
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#D0FF35]/30 bg-[#D0FF35]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#D0FF35]">
                    <span className="size-1.5 rounded-full bg-[#D0FF35] animate-pulse" />
                    {profile.experience}
                  </span>
                </div>
                <div className="h-[2px] w-full bg-white/10">
                  <div
                    ref={storyProgressBarRef}
                    className="h-full w-full origin-left scale-x-0 bg-[#D0FF35]"
                  />
                </div>
              </div>
            </div>

            {/* Magnetic Verified Contact & Profile Pills */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <MagneticButton strength={0.26}>
                <a
                  href={`mailto:${email}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-medium text-white/85 hover:bg-[#D0FF35] hover:text-[#0C0C0C] hover:border-[#D0FF35] transition-all"
                >
                  <Mail className="size-3.5 text-[#D0FF35] group-hover:text-[#0C0C0C] transition-colors" />
                  <span>Email</span>
                </a>
              </MagneticButton>
              <MagneticButton strength={0.26}>
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-medium text-white/85 hover:bg-[#D0FF35] hover:text-[#0C0C0C] hover:border-[#D0FF35] transition-all"
                >
                  <LinkedInIcon className="size-3.5" />
                  <span>LinkedIn ↗</span>
                </a>
              </MagneticButton>
              <MagneticButton strength={0.26}>
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-medium text-white/85 hover:bg-[#D0FF35] hover:text-[#0C0C0C] hover:border-[#D0FF35] transition-all"
                >
                  <GitHubIcon className="size-3.5" />
                  <span>GitHub ↗</span>
                </a>
              </MagneticButton>
            </div>
          </div>

          {/* Right Scrolling Professional Storytelling Column */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-[#D0FF35]" />
                <span className="font-mono text-xs uppercase tracking-widest text-[#D0FF35] font-semibold">
                  EXECUTIVE SUMMARY
                </span>
              </div>

              <p className="font-body text-lg sm:text-2xl text-white/95 leading-relaxed font-light">
                {profile.summary}
              </p>

              <p className="font-body text-sm sm:text-base text-white/75 leading-relaxed">
                {profile.aboutNarrative.careerOverview}
              </p>
            </div>

            {/* Animated Verified Statistics Counters */}
            <div
              ref={statsContainerRef}
              className="border-y border-white/10 py-6 grid grid-cols-2 sm:grid-cols-4 gap-6"
            >
              {stats.map((stat, idx) => (
                <div key={stat.id} className="group/stat space-y-1">
                  <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-baseline">
                    <span
                      ref={(el) => {
                        counterNumberRefs.current[idx] = el;
                      }}
                      className="tabular-nums"
                    >
                      {stat.decimals > 0
                        ? stat.targetNumber.toFixed(stat.decimals)
                        : String(stat.targetNumber)}
                    </span>
                    {stat.suffix ? (
                      <span className="text-[#D0FF35] text-lg sm:text-xl ml-0.5 font-mono">
                        {stat.suffix}
                      </span>
                    ) : null}
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/85 font-semibold">
                    {stat.label}
                  </p>
                  <p className="font-body text-xs text-white/55 leading-snug">{stat.detail}</p>
                </div>
              ))}
            </div>

            {/* Core Technical Competencies */}
            <div className="space-y-3.5">
              <span className="font-mono text-xs uppercase tracking-widest text-white/45 font-semibold block">
                CORE TECHNICAL COMPETENCIES
              </span>
              <div className="flex flex-wrap gap-2">
                {profile.expertise.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-white/85 hover:border-[#D0FF35]/60 hover:bg-[#D0FF35]/10 hover:text-white transition-all duration-200 cursor-default"
                  >
                    <span className="size-1.5 rounded-full bg-[#D0FF35]" />
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Primary Magnetic Action Buttons */}
            <div className="border-t border-white/10 pt-6 flex flex-wrap gap-3.5">
              <MagneticButton>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D0FF35] px-6 py-3 font-mono text-xs font-bold text-[#0C0C0C] uppercase tracking-wide transition-all hover:bg-white active:scale-95 shadow-[0_0_24px_rgba(208,255,55,0.18)]"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-6 py-3 font-mono text-xs font-medium text-white uppercase tracking-wide hover:border-[#D0FF35]/60 hover:bg-white/5 transition-all active:scale-95"
                >
                  <FileText className="size-3.5 text-[#D0FF35]" />
                  <span>View Résumé</span>
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-6 py-3 font-mono text-xs font-medium text-white uppercase tracking-wide hover:border-[#D0FF35]/60 hover:bg-white/5 transition-all active:scale-95"
                >
                  <Mail className="size-3.5 text-[#D0FF35]" />
                  <span>Contact Me</span>
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TECHNICAL FOUNDATIONS & ARCHITECTURE: ANIMATED ICONS, SPOTLIGHT, TILT & BORDER TRACING */}
      <section
        ref={pillarsSectionRef}
        className="relative z-10 w-full border-b border-white/10 py-12 sm:py-16 px-4 sm:px-6 lg:px-[2.5vw]"
      >
        <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="size-2 rounded-full bg-[#D0FF35]" />
                  <span className="font-mono text-xs uppercase tracking-widest text-white/55 font-semibold">
                    02 {"//"} ENGINEERING PILLARS
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  Technical Foundations &amp; Architecture
                </h2>
              </div>
              <p className="font-mono text-xs text-white/50 max-w-sm">
                Core paradigms governing full stack delivery, API design, and automation.
              </p>
            </div>
            <div data-section-divider className="h-px w-full origin-left bg-white/15" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertisePillars.map((pillar) => (
              <TiltCard key={pillar.title} maxTilt={3.2} className="h-full">
                <div
                  onPointerMove={handleCardSpotlightMove}
                  className={cn(
                    "group relative h-full flex flex-col justify-between p-6 sm:p-7 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-[#D0FF35]/40 transition-colors duration-300 overflow-hidden",
                    "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300",
                    "before:[background:radial-gradient(360px_circle_at_var(--spotlight-x,50%)_var(--spotlight-y,50%),rgba(208,255,55,0.11),transparent_70%)]"
                  )}
                >
                  {/* Animated SVG Perimeter Border Tracing */}
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <rect
                      x="1"
                      y="1"
                      width="calc(100% - 2px)"
                      height="calc(100% - 2px)"
                      rx="16"
                      ry="16"
                      fill="none"
                      stroke="#D0FF35"
                      strokeWidth="1.5"
                      pathLength={1}
                      className="about-border-trace-rect opacity-0 group-hover:opacity-100"
                    />
                  </svg>

                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#D0FF35]">
                        {pillar.number}
                      </span>
                      <div className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] group-hover:border-[#D0FF35]/40 transition-colors">
                        <PillarAnimatedIcon index={pillar.iconIndex} />
                      </div>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white tracking-tight group-hover:text-[#D0FF35] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-white/75 leading-relaxed">
                      {pillar.content}
                    </p>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROVEN DELIVERY CAPABILITIES: CONCEPTUAL ANIMATED SVG CONNECTIONS, FLOWING PARTICLES & INTERACTIVE HIGHLIGHTING */}
      <section
        ref={strengthsSectionRef}
        className="relative z-10 w-full border-b border-white/10 py-12 sm:py-16 px-4 sm:px-6 lg:px-[2.5vw]"
      >
        <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="size-2 rounded-full bg-[#D0FF35]" />
                  <span className="font-mono text-xs uppercase tracking-widest text-white/55 font-semibold">
                    03 {"//"} ARCHITECTURAL STRENGTHS
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  Proven Delivery Capabilities
                </h2>
              </div>
              <p className="font-mono text-xs text-white/50 max-w-sm">
                Hover any capability node to inspect system interconnections across the delivery matrix.
              </p>
            </div>
            <div data-section-divider className="h-px w-full origin-left bg-white/15" />
          </div>

          <div className="relative">
            {/* Desktop Conceptual Animated SVG Connection Network & Flowing Particles */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 480"
              preserveAspectRatio="none"
              className="pointer-events-none hidden md:block absolute inset-0 h-full w-full z-0"
            >
              {CAPABILITY_EDGES.map((edge) => {
                const isConnected =
                  hoveredStrengthIdx !== null && edge.nodes.includes(hoveredStrengthIdx);
                const isDimmed = hoveredStrengthIdx !== null && !isConnected;

                return (
                  <g key={edge.id}>
                    {/* Base Conduit Line */}
                    <path
                      d={edge.d}
                      fill="none"
                      stroke={isConnected ? "#D0FF35" : "rgba(255,255,255,0.14)"}
                      strokeWidth={isConnected ? "2" : "1"}
                      opacity={isDimmed ? 0.3 : 1}
                      className="transition-all duration-300"
                    />
                    {/* Flowing Particles Along Cable */}
                    {!shouldReduceMotion ? (
                      <path
                        d={edge.d}
                        fill="none"
                        stroke="#D0FF35"
                        strokeWidth={isConnected ? "2.6" : "1.6"}
                        opacity={isConnected ? 0.95 : isDimmed ? 0.15 : 0.45}
                        className={
                          isConnected ? "about-particle-flow-fast" : "about-particle-flow"
                        }
                      />
                    ) : null}
                  </g>
                );
              })}

              {/* Central Architectural Sync Hub */}
              <g transform="translate(500, 240)">
                <circle
                  r={hoveredStrengthIdx !== null ? 24 : 18}
                  fill="#0C0C0C"
                  stroke={hoveredStrengthIdx !== null ? "#D0FF35" : "rgba(255,255,255,0.22)"}
                  strokeWidth="1.5"
                  className="transition-all duration-300"
                />
                <circle
                  r="4"
                  fill="#D0FF35"
                  className={cn(!shouldReduceMotion && "animate-pulse")}
                />
              </g>
            </svg>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
              {profile.strengths.map((strength, index) => {
                const isActive = hoveredStrengthIdx === index;
                const isLinked = hoveredStrengthIdx !== null && !isActive;

                return (
                  <div key={strength.id} className="relative">
                    {/* Mobile vertical connecting conduit */}
                    {index > 0 ? (
                      <div
                        aria-hidden="true"
                        className="md:hidden mx-auto -mt-6 mb-0 h-6 w-px bg-gradient-to-b from-[#D0FF35]/50 to-white/15"
                      />
                    ) : null}

                    <TiltCard maxTilt={2.8} className="h-full">
                      <div
                        onPointerEnter={() => setHoveredStrengthIdx(index)}
                        onPointerLeave={() => setHoveredStrengthIdx(null)}
                        onFocus={() => setHoveredStrengthIdx(index)}
                        onBlur={() => setHoveredStrengthIdx(null)}
                        onPointerMove={handleCardSpotlightMove}
                        tabIndex={0}
                        className={cn(
                          "group relative h-full p-6 sm:p-7 rounded-2xl border bg-[#0E0E0E]/95 transition-all duration-300 space-y-3 overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-[#D0FF35]",
                          isActive
                            ? "border-[#D0FF35]/70 shadow-[0_0_28px_rgba(208,255,55,0.12)]"
                            : isLinked
                              ? "border-[#D0FF35]/25"
                              : "border-white/12 hover:border-[#D0FF35]/50",
                          "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300",
                          "before:[background:radial-gradient(400px_circle_at_var(--spotlight-x,50%)_var(--spotlight-y,50%),rgba(208,255,55,0.09),transparent_70%)]"
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-[#D0FF35] via-[#D0FF35]/60 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                        />

                        <div className="relative z-10 space-y-3">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs text-[#D0FF35] font-semibold">
                              0{index + 1}
                            </span>
                            <span data-inner-rule className="h-px flex-1 origin-left bg-white/15" />
                            <span
                              className={cn(
                                "hidden sm:inline-flex font-mono text-[10px] tracking-widest uppercase transition-colors",
                                isActive ? "text-[#D0FF35]" : "text-white/35"
                              )}
                            >
                              {isActive ? "ACTIVE NODE" : "SYNCED"}
                            </span>
                            <ShieldCheck
                              className={cn(
                                "size-4 transition-transform duration-300",
                                isActive
                                  ? "text-[#D0FF35] scale-110"
                                  : "text-[#D0FF35]/80 group-hover:scale-110"
                              )}
                            />
                          </div>
                          <h3 className="font-heading text-lg font-bold text-white group-hover:text-[#D0FF35] transition-colors">
                            {strength.title}
                          </h3>
                          <p className="font-body text-xs sm:text-sm text-white/75 leading-relaxed">
                            {strength.description}
                          </p>
                        </div>
                      </div>
                    </TiltCard>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. EDUCATION & QUALIFICATIONS: SCROLL-DRIVEN TIMELINE, GLOWING NODES, ACTIVE CARD HIGHLIGHT & ANIMATED BADGE BORDERS */}
      <section
        id="education"
        className="relative z-10 w-full border-b border-white/10 py-12 sm:py-16 px-4 sm:px-6 lg:px-[2.5vw] scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="size-2 rounded-full bg-[#D0FF35]" />
                  <span className="font-mono text-xs uppercase tracking-widest text-white/55 font-semibold">
                    04 {"//"} ACADEMIC FOUNDATIONS
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  Education &amp; Qualifications
                </h2>
              </div>
              <p className="font-mono text-xs text-white/50 max-w-sm">
                Verified undergraduate Computer Engineering degree and scientific foundations.
              </p>
            </div>
            <div className="h-px w-full bg-white/15" />
          </div>

          <div ref={educationTimelineRef} className="relative space-y-6 md:pl-10">
            {/* Static Vertical Guide Track */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3.5 hidden w-px bg-white/10 md:block"
            />
            {/* Scrubbed Lime Connecting Progress Line */}
            <div
              ref={educationLineRef}
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3.5 hidden w-px origin-top scale-y-0 bg-gradient-to-b from-[#D0FF35] via-[#D0FF35]/85 to-[#D0FF35]/20 md:block"
            />

            {education.map((edu, index) => (
              <div
                key={edu.id}
                ref={(el) => {
                  educationCardRefs.current[index] = el;
                }}
                className="relative"
              >
                {/* Glowing Milestone Node */}
                <div
                  ref={(el) => {
                    educationNodeRefs.current[index] = el;
                  }}
                  aria-hidden="true"
                  className="absolute top-7 -left-10 hidden size-7 items-center justify-center rounded-full border border-white/20 bg-[#0C0C0C] font-mono text-[11px] font-bold text-white/40 transition-all duration-300 md:flex"
                >
                  0{index + 1}
                </div>

                <div
                  ref={(el) => {
                    educationBoxRefs.current[index] = el;
                  }}
                  onPointerMove={handleCardSpotlightMove}
                  className={cn(
                    "group relative p-6 sm:p-7 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-[#D0FF35]/50 transition-all duration-300 overflow-hidden",
                    "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300",
                    "before:[background:radial-gradient(480px_circle_at_var(--spotlight-x,50%)_var(--spotlight-y,50%),rgba(208,255,55,0.08),transparent_70%)]"
                  )}
                >
                  {/* Active Left Accent Indicator */}
                  <span
                    ref={(el) => {
                      educationAccentRefs.current[index] = el;
                    }}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 bottom-0 left-0 w-[3px] origin-top scale-y-0 bg-[#D0FF35] transition-transform duration-300"
                  />

                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="space-y-2 max-w-3xl">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#D0FF35] font-semibold">
                          0{index + 1}
                        </span>
                        <span className="font-mono text-xs uppercase tracking-wider text-white/55">
                          {edu.period}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-white group-hover:text-[#D0FF35] transition-colors">
                        {edu.degree}
                        {edu.specialization ? ` (${edu.specialization})` : ""}
                      </h3>

                      <p className="font-body text-sm font-medium text-white/85">
                        {edu.institution}
                        {edu.location ? ` · ${edu.location}` : ""}
                      </p>

                      <p className="font-body text-xs sm:text-sm text-white/70 leading-relaxed pt-1">
                        {edu.summary}
                      </p>
                    </div>

                    {/* Qualification Badge with Animated Rotating Shimmer Border */}
                    <div className="shrink-0 self-start lg:self-auto">
                      <div className="relative inline-flex rounded-full p-[1.5px] overflow-hidden bg-white/15">
                        <span
                          aria-hidden="true"
                          className="about-badge-shimmer pointer-events-none absolute -inset-[120%] [background:conic-gradient(from_0deg,transparent_55%,#D0FF35_85%,transparent_100%)]"
                        />
                        <div className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[#0E0E0E] px-4 py-1.5 font-mono text-xs font-semibold text-[#D0FF35]">
                          <GraduationCap className="size-3.5" />
                          <span>
                            {edu.scoreLabel}: {edu.grade}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EXPLORE PROFESSIONAL EXPERIENCE: INTERACTIVE BACKGROUND EXPANSION, MAGNETIC CTA, ANIMATED ARROW & TRANSITION */}
      <section className="relative z-10 w-full py-10 sm:py-12 px-4 sm:px-6 lg:px-[2.5vw]">
        <div
          ref={nextCtaCardRef}
          onPointerMove={handleCardSpotlightMove}
          className="group/cta relative max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 p-7 sm:p-9 rounded-2xl border border-white/12 bg-white/[0.02] hover:border-[#D0FF35]/50 transition-colors duration-300 overflow-hidden"
        >
          {/* Interactive Expanding Lime Background Aura on Hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 size-44 rounded-full bg-[#D0FF35]/10 blur-3xl scale-50 opacity-0 transition-all duration-700 ease-out group-hover/cta:scale-[3.4] group-hover/cta:opacity-100"
          />

          {/* Top Animated Border Sweep */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-[#D0FF35] to-transparent transition-transform duration-700 group-hover/cta:scale-x-100"
          />

          <div className="relative z-10 space-y-1 text-center sm:text-left">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#D0FF35] font-semibold block">
              NEXT CHAPTER // EXPERIENCE TIMELINE
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-white group-hover/cta:text-[#D0FF35] transition-colors">
              Explore Professional Experience
            </h3>
            <p className="font-body text-xs sm:text-sm text-white/70">
              Review confirmed tenures across La Net Team, Anant Soft Computing, and ETD.
            </p>
          </div>

          <div className="relative z-10">
            <MagneticButton strength={0.3}>
              <Link
                href="/experience"
                className="group/btn inline-flex items-center gap-2.5 rounded-full bg-[#D0FF35] px-7 py-3.5 font-mono text-xs font-bold text-[#0C0C0C] uppercase tracking-wider hover:bg-white transition-all duration-300 active:scale-95 shadow-[0_0_28px_rgba(208,255,55,0.2)]"
              >
                <span>View Experience Timeline</span>
                <span className="relative inline-flex size-4 overflow-hidden items-center justify-center">
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-5" />
                  <ArrowRight className="size-4 absolute -translate-x-5 transition-transform duration-300 group-hover/btn:translate-x-0" />
                </span>
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
