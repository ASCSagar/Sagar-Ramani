"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Info,
  Layers,
  Sparkles,
} from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { MaskReveal, ParallaxImage } from "@/components/animations/scroll-reveal";
import { TiltCard } from "@/components/effects/spotlight-card";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/breadcrumbs";
import { AnimatedConceptualPreview } from "@/components/projects/animated-conceptual-preview";
import { ProjectHeroVisual } from "@/components/projects/case-study/project-hero-visual";
import { ProblemSolutionBridge } from "@/components/projects/case-study/problem-solution-bridge";
import { IntegrationsDataFlow } from "@/components/projects/case-study/integrations-data-flow";
import { projectKindLabels, type ProjectEntry } from "@/data/projects";

interface ProjectCaseStudyViewProps {
  project: ProjectEntry;
  parentPlatform?: ProjectEntry;
  modules: ProjectEntry[];
  relatedProjects: ProjectEntry[];
  previous: ProjectEntry | null;
  next: ProjectEntry | null;
  breadcrumbItems: BreadcrumbItem[];
}

export function ProjectCaseStudyView({
  project,
  parentPlatform,
  modules,
  relatedProjects,
  previous,
  next,
  breadcrumbItems,
}: ProjectCaseStudyViewProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const previewStageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [hoveredModuleSlug, setHoveredModuleSlug] = useState<string | null>(
    null
  );
  const [activeTech, setActiveTech] = useState<string | null>(null);

  // Subtle bidirectional vertical parallax on the Conceptual Preview showcase stage
  useGSAP(
    () => {
      const stage = previewStageRef.current;
      if (!stage || shouldReduceMotion) return;

      const tween = gsap.fromTo(
        stage,
        { y: 14 },
        {
          y: -14,
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );

      const st: ScrollTrigger | undefined = tween.scrollTrigger;
      return () => {
        st?.kill();
      };
    },
    { scope: pageRef, dependencies: [project.slug, shouldReduceMotion] }
  );

  const previewSurfaceTheme =
    project.kind === "module"
      ? "lime"
      : project.category === "EdTech Web Application" ||
        project.category === "E-Commerce Web Application"
      ? "light"
      : "dark";

  return (
    <div ref={pageRef} className="w-full bg-[#0C0C0C] text-[#FAF8F5] select-none">
      {/* 1. EDITORIAL CASE STUDY HERO WITH UNIQUE PROJECT VISUAL */}
      <section className="relative w-full border-b border-white/10 pt-24 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              {/* Classification Pills */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D0FF35]/35 bg-[#D0FF35]/10 px-3.5 py-1 font-mono text-xs font-semibold text-[#D0FF35]">
                  <span className="size-1.5 rounded-full bg-[#D0FF35]" />
                  {project.employer} · {projectKindLabels[project.kind]}
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-xs text-white/75">
                  {project.caseStudyStatus === "overview"
                    ? "Verified Case Study Overview"
                    : "Detailed Case Study Pending Verification"}
                </span>
                {project.featured ? (
                  <span className="rounded-full border border-[#D0FF35]/40 bg-[#D0FF35] px-3.5 py-1 font-mono text-xs text-[#0C0C0C] font-bold uppercase">
                    Featured
                  </span>
                ) : null}
              </div>

              {/* High-Contrast Display Heading (Zero opacity hide or text reveal) */}
              <div className="space-y-4">
                <h1 className="font-display text-[clamp(2.25rem,4.6vw,4.5rem)] font-bold tracking-[-0.03em] text-white leading-[1.06]">
                  {project.title}
                </h1>
                <p className="font-body text-base sm:text-xl text-white/80 max-w-2xl leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>

              {/* Interactive Action Pills */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {parentPlatform ? (
                  <MagneticButton strength={0.18}>
                    <Link
                      href={`/projects/${parentPlatform.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#D0FF35]/40 bg-[#151A0D] px-5 py-2.5 font-mono text-xs font-medium text-[#D0FF35] hover:bg-[#D0FF35] hover:text-[#0C0C0C] transition-colors"
                    >
                      <Layers className="size-3.5" aria-hidden="true" />
                      <span>Part of {parentPlatform.title}</span>
                    </Link>
                  </MagneticButton>
                ) : null}

                {project.liveUrl ? (
                  <MagneticButton strength={0.2}>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/live inline-flex items-center gap-2 rounded-full bg-[#D0FF35] px-6 py-2.5 font-mono text-xs font-bold text-[#0C0C0C] uppercase tracking-wider hover:bg-white transition-colors"
                    >
                      <span>Visit Live Website</span>
                      <ArrowUpRight
                        className="size-3.5 transition-transform duration-300 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </MagneticButton>
                ) : null}

                {project.repositoryUrl ? (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-xs font-medium text-white hover:border-[#D0FF35] hover:text-[#D0FF35] transition-colors"
                  >
                    <span>Public Repository</span>
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                ) : null}

                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-transparent px-5 py-2.5 font-mono text-xs text-white/75 hover:text-white hover:border-white/35 transition-colors"
                >
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                  <span>Back to Projects</span>
                </Link>
              </div>
            </div>

            {/* Project-Specific Interactive Hero Visual */}
            <div className="lg:col-span-5">
              <ProjectHeroVisual
                project={project}
                moduleCount={modules.length}
              />
            </div>
          </div>

          {/* 2. LARGE IMMERSIVE CONCEPTUAL PREVIEW WITH LAYERED DEPTH & PARALLAX */}
          <div ref={previewStageRef} className="mt-10 sm:mt-14">
            <TiltCard maxTilt={2} className="rounded-3xl">
              {project.coverImage ? (
                <MaskReveal className="rounded-3xl">
                  <ParallaxImage className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-white/12 bg-[#101010]">
                    <Image
                      src={project.coverImage.src}
                      alt={project.coverImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 1200px"
                      className="object-cover"
                    />
                  </ParallaxImage>
                </MaskReveal>
              ) : (
                <AnimatedConceptualPreview
                  project={project}
                  variant="case-study"
                  surfaceTheme={previewSurfaceTheme}
                  highlightedModuleSlug={
                    modules.length > 0 ? hoveredModuleSlug : null
                  }
                  onHighlightModule={
                    modules.length > 0 ? setHoveredModuleSlug : undefined
                  }
                  className="rounded-3xl shadow-2xl"
                />
              )}
            </TiltCard>
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL CASE STUDY BODY */}
      <section className="relative w-full py-14 sm:py-20 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto space-y-12 sm:space-y-14">
          {/* Transparent Verification Banner for Pending Details */}
          {project.caseStudyStatus === "pending-details" ? (
            <div className="flex items-start gap-3.5 rounded-2xl border border-[#D0FF35]/30 bg-[#13170B] p-5 sm:p-6 font-body text-sm text-white/80">
              <Info
                className="mt-0.5 size-4 shrink-0 text-[#D0FF35]"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D0FF35] font-semibold">
                  Baseline Verified Record
                </p>
                <p>
                  Only verified baseline information is shown for this entry.
                  Additional architecture diagrams, technical challenges, and
                  approved screenshots remain omitted until confirmed rather
                  than fabricated.
                </p>
              </div>
            </div>
          ) : null}

          {/* Project Overview (Warm Paper Surface) + Sticky Project Information Panel */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 rounded-3xl border border-black/10 bg-[#F4F4F0] text-[#0C0C0C] p-6 sm:p-8 lg:p-10 space-y-6">
              <div className="border-b border-black/10 pb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded bg-[#0C0C0C] text-[#D0FF35] font-mono text-[10px] uppercase tracking-[0.16em] font-semibold">
                    Scope &amp; Responsibilities
                  </span>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0C0C0C]">
                    Project Overview
                  </h2>
                </div>
                <span className="font-display text-3xl font-bold text-black/15">
                  01
                </span>
              </div>

              <div className="space-y-5 font-body text-sm sm:text-base text-[#32312D] leading-relaxed">
                {project.detailedOverview ? (
                  <p className="text-base sm:text-lg text-[#0C0C0C] font-medium leading-relaxed">
                    {project.detailedOverview}
                  </p>
                ) : null}

                {project.responsibilities && project.responsibilities.length > 0 ? (
                  <div className="space-y-3 pt-2">
                    <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#585651] uppercase">
                      Individual Responsibilities
                    </p>
                    <ul className="space-y-3">
                      {project.responsibilities.map((item, idx) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FAF8F5] border border-black/8"
                        >
                          <span className="px-1.5 py-0.5 rounded bg-[#0C0C0C] text-[#D0FF35] font-mono text-[10px] font-bold shrink-0 mt-0.5">
                            0{idx + 1}
                          </span>
                          <span className="text-[#1D1C19]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-[#EAE9E2] border border-black/8">
                    <p className="text-[#272622]">{project.responsibilitiesNote}</p>
                  </div>
                )}

                {parentPlatform ? (
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#0C0C0C] text-[#FAF8F5]">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#D0FF35]">
                        Parent Suite Ecosystem
                      </span>
                      <p className="font-heading text-sm font-semibold mt-0.5">
                        Grouped inside {parentPlatform.title}
                      </p>
                    </div>
                    <Link
                      href={`/projects/${parentPlatform.slug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D0FF35] text-[#0C0C0C] font-mono text-[11px] font-semibold hover:bg-white transition-colors"
                    >
                      Open Suite
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ) : null}
              </div>
            </div>

            {/* Sticky Project Information Panel */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28 rounded-3xl border border-white/12 bg-[#101010] p-6 sm:p-8 space-y-6">
              <div className="border-b border-white/10 pb-4 flex items-end justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D0FF35] font-semibold">
                    Specifications
                  </span>
                  <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                    Project Information
                  </h2>
                </div>
                <Sparkles className="w-4 h-4 text-[#D0FF35]" aria-hidden="true" />
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <span className="text-white/45 uppercase">Company</span>
                  <span className="font-semibold text-white">{project.employer}</span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <span className="text-white/45 uppercase">Classification</span>
                  <span className="font-semibold text-white">
                    {projectKindLabels[project.kind]}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <span className="text-white/45 uppercase">Category</span>
                  <span className="font-semibold text-white text-right">
                    {project.category}
                  </span>
                </div>
                {project.industry ? (
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                    <span className="text-white/45 uppercase">Industry</span>
                    <span className="text-right font-semibold text-white">
                      {project.industry}
                    </span>
                  </div>
                ) : null}
                {project.role ? (
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                    <span className="text-white/45 uppercase">Role</span>
                    <span className="font-semibold text-[#D0FF35]">
                      {project.role}
                    </span>
                  </div>
                ) : null}
                {project.startDate || project.endDate ? (
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                    <span className="text-white/45 uppercase">Timeline</span>
                    <span className="font-semibold text-white">
                      {[project.startDate, project.endDate]
                        .filter(Boolean)
                        .join(" – ")}
                    </span>
                  </div>
                ) : null}

                {/* Interactive Technology Badges */}
                <div className="pt-2 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-white/45 uppercase tracking-wider">
                      Technology Stack
                    </p>
                    <span className="text-[10px] text-[#D0FF35]">
                      {project.technologies.length} Tags
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => {
                      const isActive = activeTech === tech;
                      return (
                        <span
                          key={tech}
                          onMouseEnter={() => setActiveTech(tech)}
                          onMouseLeave={() => setActiveTech(null)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] transition-all duration-300 cursor-default ${
                            isActive
                              ? "border-[#D0FF35] bg-[#D0FF35] text-[#0C0C0C] font-semibold -translate-y-0.5 shadow-md"
                              : "border-white/15 bg-white/5 text-white/85 hover:border-[#D0FF35]/50"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isActive ? "bg-[#0C0C0C]" : "bg-[#D0FF35]"
                            }`}
                          />
                          {tech}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Business Problem & Solution with Animated Visual Bridge */}
          <ProblemSolutionBridge
            businessProblem={project.businessProblem}
            solutionSummary={project.solutionSummary}
            solutionType={project.solutionType}
          />

          {/* Interactive Key Features Grid */}
          {project.keyFeatures && project.keyFeatures.length > 0 ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="size-2 rounded-full bg-[#D0FF35]" />
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-white/60 font-semibold">
                    KEY CAPABILITIES &amp; FEATURES
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#D0FF35]">
                  {project.keyFeatures.length} Verified
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {project.keyFeatures.map((feature, idx) => (
                  <TiltCard key={feature} maxTilt={4} className="h-full">
                    <div className="group h-full rounded-2xl border border-white/10 bg-[#111111] p-6 space-y-4 transition-colors duration-300 hover:border-[#D0FF35]/60">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded bg-white/6 font-mono text-[10px] text-white/65 group-hover:bg-[#D0FF35] group-hover:text-[#0C0C0C] transition-colors font-semibold">
                          0{idx + 1}
                        </span>
                        <div className="w-8 h-8 rounded-lg bg-[#D0FF35]/10 border border-[#D0FF35]/25 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                          <CheckCircle2
                            className="size-4 text-[#D0FF35]"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                      <p className="font-body text-sm text-white/85 leading-relaxed">
                        {feature}
                      </p>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </div>
          ) : null}

          {/* Conceptual API Flow for Third-Party Integrations */}
          {project.thirdPartyIntegrations &&
          project.thirdPartyIntegrations.length > 0 ? (
            <IntegrationsDataFlow
              projectTitle={project.title}
              integrations={project.thirdPartyIntegrations}
            />
          ) : null}

          {/* Technical Challenges & Engineering Solutions */}
          {(project.technicalChallenges &&
            project.technicalChallenges.length > 0) ||
          (project.engineeringSolutions &&
            project.engineeringSolutions.length > 0) ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {project.technicalChallenges &&
              project.technicalChallenges.length > 0 ? (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-4">
                  <h3 className="font-heading text-lg font-bold text-white border-b border-white/10 pb-3">
                    Technical Challenges
                  </h3>
                  <ul className="space-y-2.5 font-body text-sm text-white/75">
                    {project.technicalChallenges.map((challenge) => (
                      <li key={challenge} className="flex items-start gap-3">
                        <span className="size-1.5 rounded-full bg-white/40 mt-2 shrink-0" />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {project.engineeringSolutions &&
              project.engineeringSolutions.length > 0 ? (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-4">
                  <h3 className="font-heading text-lg font-bold text-white border-b border-white/10 pb-3">
                    Engineering Solutions
                  </h3>
                  <ul className="space-y-2.5 font-body text-sm text-white/75">
                    {project.engineeringSolutions.map((solution) => (
                      <li key={solution} className="flex items-start gap-3">
                        <span className="size-1.5 rounded-full bg-[#D0FF35] mt-2 shrink-0" />
                        <span>{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* System Architecture Overview */}
          {project.architecture ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-6">
              <div className="border-b border-white/10 pb-4 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <Code2 className="size-4 text-[#D0FF35]" aria-hidden="true" />
                  <h3 className="font-heading text-lg font-bold text-white">
                    System Architecture Overview
                  </h3>
                </div>
                <p className="font-body text-sm text-white/60">
                  {project.architecture.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {project.architecture.layers.map((layer) => (
                  <div
                    key={layer.name}
                    className="rounded-xl border border-white/10 bg-black/40 p-5 space-y-2"
                  >
                    <p className="font-mono text-xs font-bold text-[#D0FF35] uppercase tracking-wider">
                      {layer.name}
                    </p>
                    <p className="font-body text-xs sm:text-sm leading-relaxed text-white/70">
                      {layer.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Approved Screenshot Gallery */}
          {project.gallery && project.gallery.length > 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-6">
              <h3 className="font-heading text-lg font-bold text-white border-b border-white/10 pb-3">
                Screenshot Gallery
              </h3>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {project.gallery.map((image) => (
                  <figure key={image.src} className="space-y-2.5">
                    <MaskReveal className="rounded-xl border border-white/15 bg-black">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 500px"
                          className="object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    </MaskReveal>
                    {image.caption ? (
                      <figcaption className="font-mono text-xs text-white/50">
                        {image.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            </div>
          ) : null}

          {/* Verified Outcomes */}
          {project.verifiedAchievements &&
          project.verifiedAchievements.length > 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-4">
              <h3 className="font-heading text-lg font-bold text-white border-b border-white/10 pb-3">
                Verified Outcomes
              </h3>
              <ul className="space-y-2.5 font-body text-sm text-white/75">
                {project.verifiedAchievements.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="size-1.5 rounded-full bg-[#D0FF35] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {/* Grouped Application Modules (TrueValue Platform) */}
          {modules.length > 0 ? (
            <div className="rounded-3xl border border-white/12 bg-[#101010] p-6 sm:p-8 space-y-6">
              <div className="border-b border-white/10 pb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <Layers className="size-4 text-[#D0FF35]" aria-hidden="true" />
                    <h3 className="font-heading text-xl font-bold text-white">
                      Application Modules ({modules.length})
                    </h3>
                  </div>
                  <p className="font-body text-sm text-white/65">
                    Individual modules grouped within {project.title}. Hover or
                    open any module to inspect its baseline details.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {modules.map((mod, idx) => {
                  const isHighlighted = hoveredModuleSlug === mod.slug;
                  return (
                    <Link
                      key={mod.slug}
                      href={`/projects/${mod.slug}`}
                      onMouseEnter={() => setHoveredModuleSlug(mod.slug)}
                      onMouseLeave={() => setHoveredModuleSlug(null)}
                      className={`group flex flex-col justify-between gap-4 rounded-2xl border p-5 transition-all duration-300 ${
                        isHighlighted
                          ? "bg-[#171D0D] border-[#D0FF35] -translate-y-1 shadow-lg"
                          : "bg-black/45 border-white/10 hover:border-[#D0FF35]/60"
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D0FF35]">
                            Module 0{idx + 1}
                          </span>
                          <ArrowUpRight className="size-4 text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D0FF35]" />
                        </div>
                        <p className="font-heading text-base font-bold text-white group-hover:text-[#D0FF35] transition-colors">
                          {mod.title}
                        </p>
                        <p className="font-body text-xs leading-relaxed text-white/65">
                          {mod.shortDescription}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Related Projects with Interactive Conceptual Previews */}
          {relatedProjects.length > 0 ? (
            <section
              aria-labelledby="related-projects-heading"
              className="space-y-6 pt-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-[#D0FF35]" />
                  <h2
                    id="related-projects-heading"
                    className="font-mono text-xs uppercase tracking-widest text-white/55 font-semibold"
                  >
                    RELATED ARCHITECTURES &amp; SYSTEMS
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedProjects.map((rel, idx) => (
                  <TiltCard key={rel.slug} maxTilt={3.5} className="h-full">
                    <Link
                      href={`/projects/${rel.slug}`}
                      className="group flex h-full flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-[#101010] p-5 transition-colors duration-300 hover:border-[#D0FF35]/60"
                    >
                      <div className="space-y-4">
                        <AnimatedConceptualPreview
                          project={rel}
                          variant="compact"
                          surfaceTheme={idx % 2 === 1 ? "lime" : "dark"}
                        />

                        <div className="space-y-2 px-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] text-[#D0FF35] uppercase tracking-wider">
                              {rel.employer} · {rel.category}
                            </span>
                            <ArrowUpRight
                              className="size-4 text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D0FF35]"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="font-heading text-lg font-bold text-white group-hover:text-[#D0FF35] transition-colors">
                            {rel.title}
                          </p>
                          <p className="line-clamp-2 font-body text-xs text-white/65 leading-relaxed">
                            {rel.shortDescription}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </TiltCard>
                ))}
              </div>
            </section>
          ) : null}

          {/* Expanding Previous / Next Project Navigation */}
          <nav
            aria-label="Project sequence navigation"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/10 pt-8"
          >
            {previous ? (
              <Link
                href={`/projects/${previous.slug}`}
                className="group relative overflow-hidden flex items-center justify-between gap-4 rounded-2xl border border-white/12 bg-[#101010] px-6 py-5 transition-all duration-300 hover:border-[#D0FF35]"
              >
                <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#D0FF35] transition-transform duration-500 ease-out group-hover:scale-x-100" />
                <div className="relative z-10 flex items-center gap-4">
                  <ArrowLeft
                    className="size-5 shrink-0 text-white/50 transition-all duration-300 group-hover:-translate-x-1.5 group-hover:text-[#0C0C0C]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[10px] text-white/45 uppercase tracking-widest group-hover:text-[#0C0C0C]/70 transition-colors">
                      Previous Project
                    </p>
                    <p className="font-heading text-base font-bold text-white group-hover:text-[#0C0C0C] transition-colors">
                      {previous.title}
                    </p>
                  </div>
                </div>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {next ? (
              <Link
                href={`/projects/${next.slug}`}
                className="group relative overflow-hidden flex items-center justify-end gap-4 rounded-2xl border border-white/12 bg-[#101010] px-6 py-5 text-right transition-all duration-300 hover:border-[#D0FF35]"
              >
                <span className="pointer-events-none absolute inset-0 origin-right scale-x-0 bg-[#D0FF35] transition-transform duration-500 ease-out group-hover:scale-x-100" />
                <div className="relative z-10 flex items-center justify-end gap-4">
                  <div>
                    <p className="font-mono text-[10px] text-white/45 uppercase tracking-widest group-hover:text-[#0C0C0C]/70 transition-colors">
                      Next Project
                    </p>
                    <p className="font-heading text-base font-bold text-white group-hover:text-[#0C0C0C] transition-colors">
                      {next.title}
                    </p>
                  </div>
                  <ArrowRight
                    className="size-5 shrink-0 text-white/50 transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-[#0C0C0C]"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ) : null}
          </nav>
        </div>
      </section>
    </div>
  );
}
