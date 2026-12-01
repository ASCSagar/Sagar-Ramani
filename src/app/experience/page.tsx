import {
  AnimatedExperienceTimeline,
  type TimelineEmployerItem,
  type TimelineProjectSummary,
} from "@/components/experience/animated-experience-timeline";
import { ExperienceCTA } from "@/components/experience/experience-cta";
import { ExperienceHeroBlocks } from "@/components/experience/experience-hero-blocks";
import {
  ExperienceStatsStrip,
  type ExperienceStatItem,
  type TrajectoryMilestone,
} from "@/components/experience/experience-stats-strip";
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
  const uniqueProjectSlugs = new Set(experienceData.flatMap((emp) => emp.relatedProjectSlugs));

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
        category: project.category,
        shortDescription: project.shortDescription,
        technologies: project.technologies,
        industry: project.industry,
      }));

    return {
      employer,
      companyDuration: getEmployerDurationFormatted(employer),
      roleDurations,
      projects,
    };
  });

  const stats: ExperienceStatItem[] = [
    {
      id: "tenure",
      targetNumber: 4,
      suffix: "+",
      label: "YEARS EXPERIENCE",
      sublabel: totalCareerDuration,
      accent: true,
    },
    {
      id: "companies",
      targetNumber: experienceData.length,
      label: "COMPANIES",
      sublabel: "Engineering organizations",
    },
    {
      id: "roles",
      targetNumber: totalRoles,
      label: "ROLES HELD",
      sublabel: "Verified designations",
    },
    {
      id: "systems",
      targetNumber: uniqueProjectSlugs.size,
      label: "LINKED SYSTEMS",
      sublabel: "Published platforms & apps",
    },
  ];

  // Build chronological career trajectory steps from verified role dates (oldest -> newest)
  const trajectory: TrajectoryMilestone[] = experienceData
    .slice()
    .reverse()
    .flatMap((employer) =>
      employer.roles
        .slice()
        .reverse()
        .map((role) => ({
          id: role.id,
          step: "",
          title: role.title,
          company: employer.company,
          year: `${role.startDate.slice(0, 4)}–${role.endDate.slice(0, 4)}`,
          employerId: employer.id,
        }))
    )
    .map((entry, idx) => ({
      ...entry,
      step: String(idx + 1).padStart(2, "0"),
    }));

  return (
    <div className="relative w-full bg-[#0C0C0C] text-[#FAF8F5] select-none">
      {/* Subtle Background Engineering Grid */}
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

      {/* 1. HERO: INTERACTIVE 3D ASCENDING BLOCKS + STATS COUNTERS + TRAJECTORY LINE */}
      <section className="relative z-10 w-full overflow-hidden border-b border-white/10 pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-[2.5vw]">
        <ExperienceHeroBlocks />

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-6 sm:gap-8">
          {/* Eyebrow Pill */}
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#D0FF35] animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-white/55 font-semibold">
              02 {"//"} CAREER CHRONOLOGY &amp; PROGRESSION
            </span>
          </div>

          {/* Crisp, Full-Contrast Oversized Headline */}
          <div className="max-w-4xl">
            <h1 className="font-display text-[clamp(2.25rem,5vw,4.75rem)] font-bold tracking-[-0.03em] text-white leading-[1.08]">
              4+ Years of Enterprise Engineering &amp; Architectural Growth
            </h1>
            <p className="mt-4 font-body text-base sm:text-xl text-white/80 max-w-3xl leading-relaxed">
              Reverse chronological employment history with confirmed designations, verified dates, calculated tenures, and associated production systems.
            </p>
          </div>

          <ExperienceStatsStrip stats={stats} trajectory={trajectory} />
        </div>
      </section>

      {/* 2. CHRONOLOGICAL TIMELINE WITH STICKY COMPANY NAV, GLOWING NODES & PROJECT PREVIEWS */}
      <section className="relative z-10 w-full border-b border-white/10 py-12 sm:py-16 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto">
          <AnimatedExperienceTimeline items={timelineItems} />
        </div>
      </section>

      {/* 3. INTERACTIVE FINAL CTA */}
      <ExperienceCTA />
    </div>
  );
}
