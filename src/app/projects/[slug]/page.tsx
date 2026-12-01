import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Info,
  Layers,
  Puzzle,
  ShieldAlert,
  Wrench,
} from "lucide-react";

import {
  MaskReveal,
  ParallaxImage,
  ScrollReveal,
  StaggerReveal,
} from "@/components/animations/scroll-reveal";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/breadcrumbs";
import { ConceptualPreview } from "@/components/shared/conceptual-preview";
import {
  getAdjacentProjects,
  getPlatformModules,
  getProjectBySlug,
  getPublishedProjects,
  getRelatedProjects,
  projectKindLabels,
} from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import { buildBreadcrumbJsonLd, buildPageMetadata, buildProjectJsonLd } from "@/lib/seo";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return buildPageMetadata({
      title: "Project Not Found",
      description: "The requested project case study could not be found.",
      path: `/projects/${slug}`,
    });
  }

  return buildPageMetadata({
    title: project.seo?.title ?? project.title,
    description: project.seo?.description ?? project.shortDescription,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const parentPlatform = project.parentPlatformSlug
    ? getProjectBySlug(project.parentPlatformSlug)
    : undefined;
  const modules = project.kind === "platform" ? getPlatformModules(project.slug) : [];
  const relatedProjects = getRelatedProjects(project);
  const { previous, next } = getAdjacentProjects(project.slug);

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    ...(parentPlatform
      ? [{ label: parentPlatform.title, href: `/projects/${parentPlatform.slug}` }]
      : []),
    { label: project.title },
  ];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: `${siteConfig.siteUrl}/` },
    { name: "Projects", url: `${siteConfig.siteUrl}/projects` },
    ...(parentPlatform
      ? [
          {
            name: parentPlatform.title,
            url: `${siteConfig.siteUrl}/projects/${parentPlatform.slug}`,
          },
        ]
      : []),
    { name: project.title, url: `${siteConfig.siteUrl}/projects/${project.slug}` },
  ]);

  return (
    <div className="w-full bg-[#0C0C0C] text-[#FAF8F5] select-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbJsonLd, buildProjectJsonLd(project)]),
        }}
      />

      {/* 1. EDITORIAL CASE STUDY HERO */}
      <section className="relative w-full border-b border-white/10 pt-28 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="space-y-6">
            {/* Classification Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D0FF35]/35 bg-[#D0FF35]/10 px-3.5 py-1 font-mono text-xs font-semibold text-[#D0FF35]">
                <span className="size-1.5 rounded-full bg-[#D0FF35]" />
                {project.employer} · {projectKindLabels[project.kind]}
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-xs text-white/70">
                {project.caseStudyStatus === "overview"
                  ? "Verified Case Study Overview"
                  : "Detailed Case Study Pending Verification"}
              </span>
              {project.featured ? (
                <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 font-mono text-xs text-white font-semibold uppercase">
                  Featured
                </span>
              ) : null}
            </div>

            {/* Oversized Case Study Title */}
            <div className="max-w-5xl space-y-4">
              <h1 className="font-display text-[clamp(2.25rem,5vw,4.75rem)] font-bold tracking-[-0.03em] text-white leading-[1.08]">
                {project.title}
              </h1>
              <p className="font-body text-base sm:text-xl text-white/70 max-w-3xl leading-relaxed">
                {project.shortDescription}
              </p>
            </div>

            {/* Action Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {parentPlatform ? (
                <Link
                  href={`/projects/${parentPlatform.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-xs font-medium text-white hover:border-[#D0FF35] hover:text-[#D0FF35] transition-colors"
                >
                  <Layers className="size-3.5 text-[#D0FF35]" aria-hidden="true" />
                  <span>Part of {parentPlatform.title}</span>
                </Link>
              ) : null}
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D0FF35] px-6 py-2.5 font-mono text-xs font-bold text-[#0C0C0C] uppercase tracking-wider hover:bg-white transition-colors"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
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
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-transparent px-5 py-2.5 font-mono text-xs text-white/70 hover:text-white hover:border-white/30 transition-colors"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                <span>Back to Projects</span>
              </Link>
            </div>
          </div>

          {/* Visual Showcase */}
          <div className="mt-10 sm:mt-12">
            <MaskReveal>
              {project.coverImage ? (
                <ParallaxImage className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-[#101010]">
                  <Image
                    src={project.coverImage.src}
                    alt={project.coverImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 1200px"
                    className="object-cover"
                  />
                </ParallaxImage>
              ) : (
                <ConceptualPreview project={project} />
              )}
            </MaskReveal>
          </div>
        </div>
      </section>

      {/* 2. CASE STUDY BODY */}
      <section className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Pending Verification Notice if applicable */}
          {project.caseStudyStatus === "pending-details" ? (
            <ScrollReveal>
              <div className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/[0.03] p-5 font-body text-sm text-white/70">
                <Info className="mt-0.5 size-4 shrink-0 text-[#D0FF35]" aria-hidden="true" />
                <p>
                  Only verified baseline information is shown for this entry. Additional architecture diagrams, technical challenges, and approved screenshots are hidden until confirmed rather than fabricated.
                </p>
              </div>
            </ScrollReveal>
          ) : null}

          {/* Project Overview & Metadata Grid */}
          <ScrollReveal className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-6">
              <div className="border-b border-white/10 pb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-[#D0FF35] font-semibold">
                  SCOPE &amp; RESPONSIBILITIES
                </span>
                <h2 className="mt-1 font-heading text-xl sm:text-2xl font-bold text-white">
                  Project Overview
                </h2>
              </div>

              <div className="space-y-4 font-body text-sm sm:text-base text-white/75 leading-relaxed">
                {project.detailedOverview ? <p>{project.detailedOverview}</p> : null}
                {project.responsibilities && project.responsibilities.length > 0 ? (
                  <div className="space-y-3 pt-2">
                    <p className="font-mono text-xs font-semibold tracking-wider text-white/50 uppercase">
                      Individual Responsibilities
                    </p>
                    <ul className="space-y-2.5">
                      {project.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="size-1.5 rounded-full bg-[#D0FF35] mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p>{project.responsibilitiesNote}</p>
                )}
              </div>
            </div>

            {/* Specifications Table */}
            <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-5">
              <div className="border-b border-white/10 pb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-white/40 font-semibold">
                  SPECIFICATIONS
                </span>
                <h2 className="mt-1 font-heading text-xl font-bold text-white">
                  Project Information
                </h2>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <span className="text-white/40 uppercase">Company</span>
                  <span className="font-semibold text-white">{project.employer}</span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <span className="text-white/40 uppercase">Classification</span>
                  <span className="font-semibold text-white">{projectKindLabels[project.kind]}</span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <span className="text-white/40 uppercase">Category</span>
                  <span className="font-semibold text-white">{project.category}</span>
                </div>
                {project.industry ? (
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                    <span className="text-white/40 uppercase">Industry</span>
                    <span className="text-right font-semibold text-white">{project.industry}</span>
                  </div>
                ) : null}
                {project.role ? (
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                    <span className="text-white/40 uppercase">Role</span>
                    <span className="font-semibold text-[#D0FF35]">{project.role}</span>
                  </div>
                ) : null}
                {project.startDate || project.endDate ? (
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                    <span className="text-white/40 uppercase">Timeline</span>
                    <span className="font-semibold text-white">
                      {[project.startDate, project.endDate].filter(Boolean).join(" – ")}
                    </span>
                  </div>
                ) : null}

                <div className="pt-2 space-y-2.5">
                  <p className="text-white/40 uppercase tracking-wider">Technology Stack</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-white/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Business Problem & Solution */}
          {project.businessProblem || project.solutionSummary ? (
            <ScrollReveal className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {project.businessProblem ? (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
                    <ShieldAlert className="size-4 text-[#D0FF35]" aria-hidden="true" />
                    <h3 className="font-heading text-lg font-bold text-white">Business Problem</h3>
                  </div>
                  <p className="font-body text-sm text-white/75 leading-relaxed">
                    {project.businessProblem}
                  </p>
                </div>
              ) : null}

              {project.solutionSummary ? (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2.5">
                      <Wrench className="size-4 text-[#D0FF35]" aria-hidden="true" />
                      <h3 className="font-heading text-lg font-bold text-white">
                        {project.solutionType === "proposed"
                          ? "Proposed Solution"
                          : "Implemented Solution"}
                      </h3>
                    </div>
                    <span className="rounded-full border border-[#D0FF35]/30 bg-[#D0FF35]/10 px-3 py-0.5 font-mono text-[10px] text-[#D0FF35] uppercase">
                      {project.solutionType === "proposed" ? "Proposed" : "Implemented"}
                    </span>
                  </div>
                  <p className="font-body text-sm text-white/75 leading-relaxed">
                    {project.solutionSummary}
                  </p>
                </div>
              ) : null}
            </ScrollReveal>
          ) : null}

          {/* Key Features & Third-Party Integrations */}
          {(project.keyFeatures && project.keyFeatures.length > 0) ||
          (project.thirdPartyIntegrations && project.thirdPartyIntegrations.length > 0) ? (
            <ScrollReveal className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {project.keyFeatures && project.keyFeatures.length > 0 ? (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
                    <CheckCircle2 className="size-4 text-[#D0FF35]" aria-hidden="true" />
                    <h3 className="font-heading text-lg font-bold text-white">Key Features</h3>
                  </div>
                  <ul className="space-y-2.5 font-body text-sm text-white/75">
                    {project.keyFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 size-3.5 shrink-0 text-[#D0FF35]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {project.thirdPartyIntegrations && project.thirdPartyIntegrations.length > 0 ? (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
                    <Puzzle className="size-4 text-[#D0FF35]" aria-hidden="true" />
                    <h3 className="font-heading text-lg font-bold text-white">
                      Third-Party Integrations
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.thirdPartyIntegrations.map((integration) => (
                      <span
                        key={integration}
                        className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-white/80"
                      >
                        {integration}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </ScrollReveal>
          ) : null}

          {/* Technical Challenges & Engineering Solutions */}
          {(project.technicalChallenges && project.technicalChallenges.length > 0) ||
          (project.engineeringSolutions && project.engineeringSolutions.length > 0) ? (
            <ScrollReveal className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {project.technicalChallenges && project.technicalChallenges.length > 0 ? (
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

              {project.engineeringSolutions && project.engineeringSolutions.length > 0 ? (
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
            </ScrollReveal>
          ) : null}

          {/* System Architecture Overview */}
          {project.architecture ? (
            <ScrollReveal>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-6">
                <div className="border-b border-white/10 pb-4 space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <Code2 className="size-4 text-[#D0FF35]" aria-hidden="true" />
                    <h3 className="font-heading text-lg font-bold text-white">
                      System Architecture Overview
                    </h3>
                  </div>
                  <p className="font-body text-sm text-white/60">{project.architecture.summary}</p>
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
            </ScrollReveal>
          ) : null}

          {/* Approved Screenshot Gallery */}
          {project.gallery && project.gallery.length > 0 ? (
            <ScrollReveal>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-6">
                <h3 className="font-heading text-lg font-bold text-white border-b border-white/10 pb-3">
                  Screenshot Gallery
                </h3>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {project.gallery.map((image) => (
                    <figure
                      key={image.src}
                      data-cursor="gallery"
                      data-cursor-label="Inspect"
                      className="space-y-2.5"
                    >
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
            </ScrollReveal>
          ) : null}

          {/* Verified Outcomes */}
          {project.verifiedAchievements && project.verifiedAchievements.length > 0 ? (
            <ScrollReveal>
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
            </ScrollReveal>
          ) : null}

          {/* Grouped Application Modules (TrueValue Platform) */}
          {modules.length > 0 ? (
            <ScrollReveal>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-6">
                <div className="border-b border-white/10 pb-4 space-y-1">
                  <div className="flex items-center gap-2.5">
                    <Layers className="size-4 text-[#D0FF35]" aria-hidden="true" />
                    <h3 className="font-heading text-lg font-bold text-white">
                      Application Modules ({modules.length})
                    </h3>
                  </div>
                  <p className="font-body text-sm text-white/60">
                    Individual modules grouped within {project.title}
                  </p>
                </div>

                <StaggerReveal className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {modules.map((mod) => (
                    <Link
                      key={mod.slug}
                      data-stagger-item
                      data-cursor="project"
                      data-cursor-label="View"
                      href={`/projects/${mod.slug}`}
                      className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/40 p-5 transition-all hover:border-[#D0FF35]/50"
                    >
                      <div className="space-y-1">
                        <p className="font-heading text-base font-bold text-white group-hover:text-[#D0FF35] transition-colors">
                          {mod.title}
                        </p>
                        <p className="font-body text-xs leading-relaxed text-white/60">
                          {mod.shortDescription}
                        </p>
                      </div>
                      <ArrowRight
                        className="size-4 shrink-0 text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-[#D0FF35]"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </StaggerReveal>
              </div>
            </ScrollReveal>
          ) : null}

          {/* Related Projects */}
          {relatedProjects.length > 0 ? (
            <section aria-labelledby="related-projects-heading" className="space-y-6 pt-6">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#D0FF35]" />
                <h2
                  id="related-projects-heading"
                  className="font-mono text-xs uppercase tracking-widest text-white/50 font-semibold"
                >
                  RELATED ARCHITECTURES &amp; SYSTEMS
                </h2>
              </div>
              <StaggerReveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProjects.map((rel) => (
                  <div key={rel.slug} data-stagger-item>
                    <Link
                      href={`/projects/${rel.slug}`}
                      data-cursor="project"
                      data-cursor-label="View"
                      className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all hover:border-[#D0FF35]/50"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] text-[#D0FF35] uppercase tracking-wider">
                            {rel.employer}
                          </span>
                          <ArrowRight
                            className="size-3.5 text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-[#D0FF35]"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-3 font-heading text-base font-bold text-white group-hover:text-[#D0FF35] transition-colors">
                          {rel.title}
                        </p>
                        <p className="mt-1.5 line-clamp-2 font-body text-xs text-white/60 leading-relaxed">
                          {rel.shortDescription}
                        </p>
                      </div>
                    </Link>
                  </div>
                ))}
              </StaggerReveal>
            </section>
          ) : null}

          {/* Previous / Next Pagination */}
          <nav
            aria-label="Project sequence navigation"
            className="flex flex-col justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center"
          >
            {previous ? (
              <Link
                href={`/projects/${previous.slug}`}
                className="group inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 text-left transition-all hover:border-[#D0FF35]/50"
              >
                <ArrowLeft
                  className="size-4 shrink-0 text-white/40 transition-transform group-hover:-translate-x-1 group-hover:text-[#D0FF35]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest">
                    Previous Project
                  </p>
                  <p className="font-heading text-sm font-bold text-white group-hover:text-[#D0FF35] transition-colors">
                    {previous.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link
                href={`/projects/${next.slug}`}
                className="group inline-flex items-center justify-end gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 text-right transition-all hover:border-[#D0FF35]/50"
              >
                <div>
                  <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest">
                    Next Project
                  </p>
                  <p className="font-heading text-sm font-bold text-white group-hover:text-[#D0FF35] transition-colors">
                    {next.title}
                  </p>
                </div>
                <ArrowRight
                  className="size-4 shrink-0 text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-[#D0FF35]"
                  aria-hidden="true"
                />
              </Link>
            ) : null}
          </nav>
        </div>
      </section>
    </div>
  );
}
