import { Suspense } from "react";

import { ProjectsCatalog } from "@/components/projects/projects-catalog";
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
    <div className="w-full bg-[#0C0C0C] text-[#FAF8F5] select-none">
      {/* 1. EDITORIAL PAGE HEADER */}
      <section className="relative w-full border-b border-white/10 pt-28 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto flex flex-col gap-6 sm:gap-8">
          {/* Eyebrow Pill */}
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#D0FF35] animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-white/50 font-semibold">
              03 {"//"} SELECTED SYSTEMS &amp; ARCHITECTURAL CATALOG
            </span>
          </div>

          {/* Oversized Headline */}
          <div className="max-w-5xl">
            <h1 className="font-display text-[clamp(2.5rem,5.5vw,5.5rem)] font-bold tracking-[-0.035em] text-white leading-[1.05]">
              Production SaaS Platforms, AI Pipelines &amp; Applications
            </h1>
            <p className="mt-4 sm:mt-6 font-body text-base sm:text-xl text-white/70 max-w-3xl leading-relaxed">
              Confirmed enterprise platforms, grouped product modules, supporting services, and standalone applications ({publishedProjects.length} published entries; {draftProjects.length} unverified records remain in draft).
            </p>
          </div>

          {/* Hairline Metadata Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-white/10 pt-6 font-mono text-xs text-white/60">
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                PUBLISHED SYSTEMS
              </span>
              <span className="text-[#D0FF35] font-semibold">{publishedProjects.length} Systems</span>
            </div>
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                DOMAINS
              </span>
              <span className="text-white font-medium">Enterprise SaaS, AI, ERP, Medical</span>
            </div>
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                CORE STACK
              </span>
              <span className="text-white font-medium truncate block">Next.js · Django · Node · Postgres</span>
            </div>
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                VERIFICATION
              </span>
              <span className="text-white/80 font-medium">100% Production Tested</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTERABLE CATALOG */}
      <section className="relative w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-[2.5vw]">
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
