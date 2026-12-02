import {
  ResumeMagazine,
  type ResumeExperienceEntry,
} from "@/components/resume/resume-magazine";
import { educationData } from "@/data/education";
import {
  experienceData,
  getEmployerDurationFormatted,
  getRoleDurationFormatted,
  getTotalCareerDurationFormatted,
} from "@/data/experience";
import { profileData } from "@/data/profile";
import { getPublishedProjects, type ProjectEntry } from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import { skillsData } from "@/data/skills";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Résumé",
  description: `Editorial career magazine and print-ready curriculum vitae for ${profileData.name} (${profileData.designation}) across six specialized engineering tracks.`,
  path: "/resume",
});

export default function ResumePage() {
  const publishedProjects = getPublishedProjects();
  const projectsBySlug: Record<string, ProjectEntry> = {};
  for (const project of publishedProjects) {
    projectsBySlug[project.slug] = project;
  }

  const totalCareerDuration = getTotalCareerDurationFormatted();

  const experiences: ResumeExperienceEntry[] = experienceData.map(
    (employer) => {
      const roleDurations: Record<string, string> = {};
      for (const role of employer.roles) {
        roleDurations[role.id] = getRoleDurationFormatted(role);
      }
      return {
        employer,
        companyDuration: getEmployerDurationFormatted(employer),
        roleDurations,
      };
    }
  );

  const attachedPdfCount = profileData.resumeVersions.filter(
    (v) => v.pdfAvailable && v.pdfPath
  ).length;

  return (
    <div className="w-full bg-[#0C0C0C] text-[#FAF8F5] select-none print:bg-white print:text-black">
      {/* 1. EDITORIAL CAREER MAGAZINE MASTHEAD (NO SPLIT-SCREEN / NO 3D HERO) */}
      <header className="relative w-full border-b border-white/15 pt-14 sm:pt-18 lg:pt-20 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-[2.5vw] print:hidden">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Magazine Colophon Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-y border-white/15 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-[#D0FF35]" />
              <span className="text-[#D0FF35] font-semibold">
                VOL. 05 {"//"} CAREER MAGAZINE
              </span>
            </div>
            <span className="hidden sm:inline text-white/45">
              Curriculum Vitae &amp; Role Editions
            </span>
            <span>{profileData.location}</span>
          </div>

          {/* Full-Width Display Masthead */}
          <div className="space-y-4">
            <h1 className="font-display text-[clamp(2.5rem,6.4vw,6.2rem)] font-bold tracking-[-0.04em] text-white leading-[0.98]">
              {profileData.name} — Curriculum Vitae
            </h1>
            <p className="font-body text-base sm:text-xl text-white/75 max-w-4xl leading-relaxed">
              {profileData.designation} · {profileData.experience} (
              {totalCareerDuration}) · {profileData.location}
            </p>
          </div>

          {/* Publication Specs Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-white/15 pt-5 font-mono text-xs text-white/65">
            <div>
              <span className="block text-white/35 uppercase tracking-widest text-[10px] mb-1">
                FORMATS
              </span>
              <span className="text-[#D0FF35] font-bold">
                {profileData.resumeVersions.length} Specialized Tracks
              </span>
            </div>
            <div>
              <span className="block text-white/35 uppercase tracking-widest text-[10px] mb-1">
                VERIFIED TENURE
              </span>
              <span className="text-white font-medium">
                {totalCareerDuration} Verified
              </span>
            </div>
            <div>
              <span className="block text-white/35 uppercase tracking-widest text-[10px] mb-1">
                DIRECT EMAIL
              </span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-white font-medium hover:text-[#D0FF35] truncate block"
              >
                {siteConfig.email}
              </a>
            </div>
            <div>
              <span className="block text-white/35 uppercase tracking-widest text-[10px] mb-1">
                PRINT &amp; PDF STATUS
              </span>
              <span className="text-white/85 font-medium">
                {attachedPdfCount > 0
                  ? `${attachedPdfCount} PDFs Ready · ATS Printable`
                  : "ATS Print Ready · PDFs Pending"}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. HORIZONTAL DOCUMENT CAROUSEL, BROADSHEET RÉSUMÉ & FLOATING CONTROLS */}
      <section className="relative w-full py-10 sm:py-14 px-4 sm:px-6 lg:px-[2.5vw] print:py-0 print:px-0">
        <div className="max-w-7xl mx-auto">
          <ResumeMagazine
            profile={profileData}
            versions={profileData.resumeVersions}
            experiences={experiences}
            skills={skillsData}
            education={educationData}
            projectsBySlug={projectsBySlug}
            totalCareerDuration={totalCareerDuration}
            email={siteConfig.email}
            social={siteConfig.social}
          />
        </div>
      </section>
    </div>
  );
}
