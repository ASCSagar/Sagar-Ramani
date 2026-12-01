import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

import {
  AnimatedExperienceTimeline,
  type TimelineEmployerItem,
  type TimelineProjectSummary,
} from "@/components/experience/animated-experience-timeline";
import {
  experienceData,
  getEmployerDurationFormatted,
  getRoleDurationFormatted,
  getTotalCareerDurationFormatted,
} from "@/data/experience";
import { getProjectBySlug, projectKindLabels } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Experience",
  description:
    "Reverse chronological career timeline across ETD, Anant Soft Computing, and La Net Team with verified dates and calculated durations.",
  path: "/experience",
});

export default function ExperiencePage() {
  const totalCareerDuration = getTotalCareerDurationFormatted();
  const totalRoles = experienceData.reduce((sum, emp) => sum + emp.roles.length, 0);

  const timelineItems: TimelineEmployerItem[] = experienceData.map((employer) => {
    const roleDurations: Record<string, string> = {};
    for (const role of employer.roles) {
      roleDurations[role.id] = getRoleDurationFormatted(role);
    }

    const projects: TimelineProjectSummary[] = employer.relatedProjectSlugs
      .map((slug) => getProjectBySlug(slug))
      .filter((project): project is NonNullable<typeof project> => Boolean(project))
      .map((project) => ({
        slug: project.slug,
        title: project.title,
        kindLabel: projectKindLabels[project.kind],
      }));

    return {
      employer,
      companyDuration: getEmployerDurationFormatted(employer),
      roleDurations,
      projects,
    };
  });

  return (
    <div className="w-full bg-[#0C0C0C] text-[#FAF8F5] select-none">
      {/* 1. EDITORIAL PAGE HEADER */}
      <section className="relative w-full border-b border-white/10 pt-28 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto flex flex-col gap-6 sm:gap-8">
          {/* Eyebrow Pill */}
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#D0FF35] animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-white/50 font-semibold">
              02 {"//"} CAREER CHRONOLOGY &amp; PROGRESSION
            </span>
          </div>

          {/* Oversized Headline */}
          <div className="max-w-5xl">
            <h1 className="font-display text-[clamp(2.5rem,5.5vw,5.5rem)] font-bold tracking-[-0.035em] text-white leading-[1.05]">
              4+ Years of Enterprise Engineering &amp; Architectural Growth
            </h1>
            <p className="mt-4 sm:mt-6 font-body text-base sm:text-xl text-white/70 max-w-3xl leading-relaxed">
              Reverse chronological employment history with confirmed designations, verified dates, calculated tenures, and associated production systems.
            </p>
          </div>

          {/* Hairline Metadata Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-white/10 pt-6 font-mono text-xs text-white/60">
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                TOTAL TENURE
              </span>
              <span className="text-[#D0FF35] font-semibold">{totalCareerDuration}</span>
            </div>
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                COMPANIES
              </span>
              <span className="text-white font-medium">{experienceData.length} Organizations</span>
            </div>
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                ROLES HELD
              </span>
              <span className="text-white font-medium">{totalRoles} Designations</span>
            </div>
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                TRAJECTORY
              </span>
              <span className="text-white/80 font-medium truncate block">
                Trainee → FSD Grade 2
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CHRONOLOGICAL TIMELINE SECTION */}
      <section className="relative w-full border-b border-white/10 py-16 sm:py-24 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto">
          <AnimatedExperienceTimeline items={timelineItems} />
        </div>
      </section>

      {/* 3. NEXT NAVIGATION STRIP */}
      <section className="relative w-full py-16 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-2xl border border-white/10 bg-white/[0.02]">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-heading text-xl font-bold text-white">
              Explore the Systems Built Across These Roles
            </h3>
            <p className="font-body text-xs sm:text-sm text-white/60">
              Browse the filterable project catalog or review role-tailored résumés.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#D0FF35] px-6 py-3 font-mono text-xs font-bold text-[#0C0C0C] uppercase tracking-wider hover:bg-white transition-colors"
            >
              <span>Browse Projects</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-6 py-3 font-mono text-xs font-medium text-white uppercase tracking-wide hover:bg-white/10 transition-all"
            >
              <FileText className="size-4" />
              <span>View Résumé</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
