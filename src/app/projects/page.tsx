import { Suspense } from "react";

import { ProjectsCatalog } from "@/components/projects/projects-catalog";
import { ProjectsHeroModules } from "@/components/projects/projects-hero-modules";
import {
  getDraftProjects,
  getPlatformModules,
  getPublishedProjects,
  getTopLevelProjects,
  type ProjectEntry,
} from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Projects",
  description:
    "Filterable project catalog across enterprise SaaS platforms, grouped modules, AI automation pipelines, and production web applications.",
  path: "/projects",
});

export default function ProjectsPage() {
  const topLevelProjects = getTopLevelProjects();
  const publishedProjects = getPublishedProjects();
  const draftProjects = getDraftProjects();

  const modulesByPlatform: Record<string, ProjectEntry[]> = {};
  for (const project of topLevelProjects) {
    if (project.kind === "platform") {
      modulesByPlatform[project.slug] = getPlatformModules(project.slug);
    }
  }

  return (
    <div className="relative w-full bg-[#0C0C0C] text-[#FAF8F5] select-none">
      {/* Subtle Ambient Background Engineering Grid */}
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

      {/* 1. EDITORIAL PAGE HEADER WITH KINETIC 3D EXHIBITION SCULPTURE */}
      <section className="relative z-10 w-full overflow-hidden border-b border-white/10 pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
              {/* Eyebrow Pill */}
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#D0FF35] animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-widest text-white/55 font-semibold">
                  03 {"//"} SELECTED SYSTEMS &amp; ARCHITECTURAL CATALOG
                </span>
              </div>

              {/* Crisp Full-Contrast Display Headline */}
              <div>
                <h1 className="font-display text-[clamp(2.25rem,4.6vw,4.5rem)] font-bold tracking-[-0.03em] text-white leading-[1.06]">
                  Production SaaS Platforms, AI Pipelines &amp; Applications
                </h1>
                <p className="mt-4 font-body text-base sm:text-xl text-white/80 max-w-2xl leading-relaxed">
                  Confirmed enterprise platforms, grouped product modules, supporting services, and standalone applications ({publishedProjects.length} published entries; {draftProjects.length} unverified records remain in draft).
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center">
              <ProjectsHeroModules />
            </div>
          </div>

          {/* Hairline Metadata Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-white/10 pt-5 font-mono text-xs text-white/70">
            <div>
              <span className="block text-white/40 uppercase tracking-widest text-[10px] mb-1">
                PUBLISHED SYSTEMS
              </span>
              <span className="text-[#D0FF35] font-semibold">
                {publishedProjects.length} Systems
              </span>
            </div>
            <div>
              <span className="block text-white/40 uppercase tracking-widest text-[10px] mb-1">
                DOMAINS
              </span>
              <span className="text-white font-medium">Enterprise SaaS, AI, ERP, Medical</span>
            </div>
            <div>
              <span className="block text-white/40 uppercase tracking-widest text-[10px] mb-1">
                CORE STACK
              </span>
              <span className="text-white font-medium truncate block">
                Next.js · Django · Node · Postgres
              </span>
            </div>
            <div>
              <span className="block text-white/40 uppercase tracking-widest text-[10px] mb-1">
                VERIFICATION
              </span>
              <span className="text-white/85 font-medium">100% Production Tested</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTERABLE CATALOG */}
      <section className="relative z-10 w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto">
          <Suspense
            fallback={
              <div
                className="space-y-8"
                aria-busy="true"
                aria-label="Loading project catalog"
              >
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-4">
                  <div className="h-10 w-full rounded-full bg-white/5" />
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {[1, 2, 3, 4, 5, 6].map((idx) => (
                    <div
                      key={idx}
                      className="h-80 rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-4"
                    >
                      <div className="h-4 w-24 rounded bg-white/10" />
                      <div className="h-6 w-48 rounded bg-white/20" />
                      <div className="h-16 w-full rounded bg-white/5" />
                    </div>
                  ))}
                </div>
              </div>
            }
          >
            <ProjectsCatalog
              topLevelProjects={topLevelProjects}
              modulesByPlatform={modulesByPlatform}
              totalPublishedCount={publishedProjects.length}
            />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
