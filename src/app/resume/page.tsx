import Link from "next/link";
import { ArrowRight, Mail, MapPin } from "lucide-react";

import { ResumeCenter } from "@/components/resume/resume-center";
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
  description: `Role-specific résumé centre and print-friendly web résumé for ${profileData.name} (${profileData.designation}).`,
  path: "/resume",
});

export default function ResumePage() {
  const publishedProjects = getPublishedProjects();
  const projectsBySlug: Record<string, ProjectEntry> = {};
  for (const project of publishedProjects) {
    projectsBySlug[project.slug] = project;
  }
  const totalCareerDuration = getTotalCareerDurationFormatted();

  return (
    <div className="w-full bg-[#0C0C0C] text-[#FAF8F5] select-none print:bg-white print:text-black">
      {/* 1. EDITORIAL PAGE HEADER (Screen) */}
      <section className="relative w-full border-b border-white/10 pt-28 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-[2.5vw] print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col gap-6 sm:gap-8">
          {/* Eyebrow Pill */}
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#D0FF35] animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-white/50 font-semibold">
              05 {"//"} EXECUTIVE RÉSUMÉ CENTRE
            </span>
          </div>

          {/* Oversized Headline */}
          <div className="max-w-5xl">
            <h1 className="font-display text-[clamp(2.5rem,5.5vw,5.5rem)] font-bold tracking-[-0.035em] text-white leading-[1.05]">
              {profileData.name} — Curriculum Vitae
            </h1>
            <p className="mt-4 sm:mt-6 font-body text-base sm:text-xl text-white/70 max-w-3xl leading-relaxed">
              {profileData.designation} · {profileData.experience} ({totalCareerDuration}) ·{" "}
              {profileData.location}
            </p>
          </div>

          {/* Hairline Metadata Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-white/10 pt-6 font-mono text-xs text-white/60">
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                FORMATS
              </span>
              <span className="text-[#D0FF35] font-semibold">
                {profileData.resumeVersions.length} Specialized Tracks
              </span>
            </div>
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                EXPERIENCE
              </span>
              <span className="text-white font-medium">{totalCareerDuration} Verified</span>
            </div>
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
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
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                PRINT STATUS
              </span>
              <span className="text-white/80 font-medium">ATS Print Ready</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. RÉSUMÉ CENTRE & STRUCTURED PRINT-FRIENDLY WEB RÉSUMÉ */}
      <section className="relative w-full py-12 sm:py-20 px-4 sm:px-6 lg:px-[2.5vw] print:py-4 print:px-0">
        <div className="max-w-7xl mx-auto space-y-12 print:space-y-6">
          <ResumeCenter versions={profileData.resumeVersions} projectsBySlug={projectsBySlug} />

          {/* Print-Friendly Structured Web Résumé */}
          <section aria-label="Web-based résumé summary" className="space-y-8 print:space-y-5">
            {/* Print-only Header */}
            <div className="hidden border-b border-black/25 pb-4 print:block">
              <h1 className="font-heading text-2xl font-bold text-black">{profileData.name}</h1>
              <p className="text-sm text-black/80">
                {profileData.designation} · {profileData.location} · {siteConfig.email}
              </p>
              <p className="mt-1 text-xs text-black/70">
                LinkedIn: {siteConfig.social.linkedin} · GitHub: {siteConfig.social.github}
              </p>
            </div>

            {/* Professional Summary */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-4 print:rounded-none print:border-0 print:border-b print:border-black/20 print:bg-white print:p-0 print:pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 print:border-black/15">
                <h2 className="font-heading text-lg font-bold text-white print:text-black">
                  Professional Summary
                </h2>
                <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-white/60 print:hidden">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5 text-[#D0FF35]" aria-hidden="true" />
                    {profileData.location}
                  </span>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#D0FF35]"
                  >
                    <Mail className="size-3.5 text-[#D0FF35]" aria-hidden="true" />
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <div className="space-y-3 font-body text-sm leading-relaxed text-white/75 print:text-black/85">
                <p>{profileData.headline}</p>
                <p>{profileData.summary}</p>
              </div>
            </div>

            {/* Confirmed Experience */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-6 print:rounded-none print:border-0 print:border-b print:border-black/20 print:bg-white print:p-0 print:pb-4">
              <div className="flex flex-row items-center justify-between border-b border-white/10 pb-3 print:border-black/15">
                <h2 className="font-heading text-lg font-bold text-white print:text-black">
                  Confirmed Experience ({totalCareerDuration})
                </h2>
                <Link
                  href="/experience"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#D0FF35] hover:underline print:hidden"
                >
                  <span>Full Timeline</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="space-y-6">
                {experienceData.map((employer) => (
                  <div
                    key={employer.id}
                    className="space-y-3 border-b border-white/10 pb-6 last:border-b-0 last:pb-0 print:border-black/15"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-heading text-base font-bold text-white print:text-black">
                        {employer.company}
                        {employer.location ? ` · ${employer.location}` : ""}
                      </p>
                      <span className="font-mono text-xs text-[#D0FF35] print:text-black/75">
                        {employer.totalPeriod} ({getEmployerDurationFormatted(employer)})
                      </span>
                    </div>

                    <div className="space-y-4 pl-3 border-l border-white/10 print:border-black/20">
                      {employer.roles.map((role) => (
                        <div key={role.id} className="space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-body text-sm font-semibold text-white print:text-black">
                              {role.title}
                            </p>
                            <span className="font-mono text-[11px] text-white/50 print:text-black/65">
                              {role.period} ({getRoleDurationFormatted(role)})
                            </span>
                          </div>
                          <ul className="list-disc space-y-1 pl-4 font-body text-xs sm:text-sm text-white/70 print:text-black/80">
                            {role.highlights.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills & Education Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-4 print:rounded-none print:border-0 print:bg-white print:p-0">
                <div className="flex flex-row items-center justify-between border-b border-white/10 pb-3 print:border-black/15">
                  <h2 className="font-heading text-lg font-bold text-white print:text-black">
                    Technical Skills
                  </h2>
                  <Link
                    href="/skills"
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#D0FF35] hover:underline print:hidden"
                  >
                    <span>Matrix</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="space-y-3">
                  {skillsData.map((group) => (
                    <div key={group.id}>
                      <p className="font-mono text-xs font-semibold text-white print:text-black">
                        {group.title}
                      </p>
                      <p className="mt-0.5 font-body text-xs text-white/65 leading-relaxed print:text-black/80">
                        {group.skills.join(", ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-4 print:rounded-none print:border-0 print:bg-white print:p-0">
                <div className="flex flex-row items-center justify-between border-b border-white/10 pb-3 print:border-black/15">
                  <h2 className="font-heading text-lg font-bold text-white print:text-black">
                    Education
                  </h2>
                  <Link
                    href="/about#education"
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#D0FF35] hover:underline print:hidden"
                  >
                    <span>Details</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="space-y-4">
                  {educationData.map((edu) => (
                    <div
                      key={edu.id}
                      className="space-y-1 border-b border-white/10 pb-3 last:border-b-0 last:pb-0 print:border-black/15"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-body text-xs sm:text-sm font-semibold text-white print:text-black">
                          {edu.degree}
                          {edu.specialization ? ` (${edu.specialization})` : ""}
                        </p>
                        <span className="rounded-full border border-[#D0FF35]/30 bg-[#D0FF35]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#D0FF35] print:border-black/30 print:bg-transparent print:text-black">
                          {edu.scoreLabel}: {edu.grade}
                        </span>
                      </div>
                      <p className="font-mono text-xs text-white/60 print:text-black/75">
                        {edu.institution} · {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
