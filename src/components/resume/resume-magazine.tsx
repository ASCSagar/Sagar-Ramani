"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText, Info, Mail, MapPin, Printer, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { useAnimationSettings } from "@/components/providers/animation-provider";
import { DocumentCarousel } from "@/components/resume/document-carousel";
import { FloatingDocumentDock } from "@/components/resume/floating-document-dock";
import { MOTION_EASES } from "@/config/motion";
import type { EducationEntry } from "@/data/education";
import type { EmployerExperience } from "@/data/experience";
import type { ProfileData, ResumeVersion } from "@/data/profile";
import type { ProjectEntry } from "@/data/projects";
import type { SkillCategory } from "@/data/skills";
import { cn } from "@/lib/utils";

export interface ResumeExperienceEntry {
  employer: EmployerExperience;
  companyDuration: string;
  roleDurations: Record<string, string>;
}

interface ResumeMagazineProps {
  profile: ProfileData;
  versions: ResumeVersion[];
  experiences: ResumeExperienceEntry[];
  skills: SkillCategory[];
  education: EducationEntry[];
  projectsBySlug: Record<string, ProjectEntry>;
  totalCareerDuration: string;
  email: string;
  social: { linkedin: string; github: string };
}

export function ResumeMagazine({
  profile,
  versions,
  experiences,
  skills,
  education,
  projectsBySlug,
  totalCareerDuration,
  email,
  social,
}: ResumeMagazineProps) {
  const [selectedId, setSelectedId] = useState<string>(versions[0]?.id ?? "");
  const [previewId, setPreviewId] = useState<string | null>(null);
  const { shouldReduceMotion } = useAnimationSettings();

  const selectedVersion =
    versions.find((v) => v.id === selectedId) ?? versions[0];
  const previewVersion = versions.find(
    (v) => v.id === previewId && v.pdfAvailable && v.pdfPath
  );

  const selectedTechSet = new Set(
    (selectedVersion?.keyTechnologies ?? []).map((t) => t.toLowerCase())
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-12 pb-24 print:space-y-4 print:pb-0">
      {/* 1. HORIZONTAL INTERACTIVE DOCUMENT CAROUSEL */}
      <DocumentCarousel
        versions={versions}
        selectedId={selectedVersion?.id ?? ""}
        onSelectVersion={setSelectedId}
        onOpenPdfPreview={setPreviewId}
      />

      {/* PDF Inline Sheet Preview (Active only when verified PDF is attached) */}
      <AnimatePresence>
        {previewVersion && previewVersion.pdfPath ? (
          <motion.div
            key={previewVersion.id}
            initial={
              shouldReduceMotion ? false : { rotateX: -10, scaleY: 0.96 }
            }
            animate={{ rotateX: 0, scaleY: 1 }}
            exit={shouldReduceMotion ? undefined : { rotateX: 6, scaleY: 0.97 }}
            transition={{ duration: 0.32, ease: MOTION_EASES.framer.out }}
            style={{ transformOrigin: "top center" }}
            className="rounded-3xl border border-[#D0FF35]/50 bg-[#121212] p-6 sm:p-8 space-y-4 print:hidden"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="inline-flex items-center gap-2 font-heading text-base font-bold text-white">
                <FileText className="size-4 text-[#D0FF35]" aria-hidden="true" />
                <span>PDF Preview: {previewVersion.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewId(null)}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 font-mono text-xs text-white/75 hover:text-white cursor-pointer"
              >
                <X className="size-3.5" />
                <span>Close Preview</span>
              </button>
            </div>
            <object
              data={previewVersion.pdfPath}
              type="application/pdf"
              className="h-[620px] w-full rounded-2xl border border-white/15 bg-black"
            >
              <p className="text-sm text-white/65">
                Inline PDF preview is unavailable in this browser. Use the
                Download link instead.
              </p>
            </object>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* 2. PAPER-UNFOLDING ACTIVE EDITION & FULL-WIDTH EDITORIAL BROADSHEET */}
      <div style={{ perspective: "1400px" }}>
        {/* Tactile Paper-Unfolding Active Edition Banner */}
        <AnimatePresence mode="wait">
          {selectedVersion ? (
            <motion.div
              key={selectedVersion.id}
              initial={
                shouldReduceMotion
                  ? false
                  : { rotateX: -14, scaleY: 0.95 }
              }
              animate={{ rotateX: 0, scaleY: 1 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { rotateX: 10, scaleY: 0.96 }
              }
              transition={{ duration: 0.36, ease: MOTION_EASES.framer.out }}
              style={{ transformOrigin: "top center" }}
              className="rounded-t-3xl border border-b-0 border-white/15 bg-[#15180E] text-[#FAF8F5] p-6 sm:p-9 lg:p-11 space-y-5 print:rounded-none print:border print:border-black/20 print:bg-white print:text-black print:p-4"
            >
              {/* Fold Crease Accent Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-4 print:border-black/15">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[#D0FF35] px-3.5 py-1 font-mono text-xs font-bold text-[#0C0C0C] uppercase tracking-wider print:border print:border-black print:bg-white">
                    Active Focus: {selectedVersion.targetRole}
                  </span>
                  <span className="font-mono text-xs text-white/60 print:text-black/65">
                    {selectedVersion.pdfAvailable
                      ? "Verified PDF Attached"
                      : "Web Edition Active · PDF Pending Verification"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D0FF35]/50 bg-[#0C0C0C] px-4 py-1.5 font-mono text-xs font-semibold text-[#D0FF35] hover:bg-[#D0FF35] hover:text-[#0C0C0C] transition-colors cursor-pointer print:hidden"
                >
                  <Printer className="size-3.5" aria-hidden="true" />
                  <span>Print Broadsheet</span>
                </button>
              </div>

              <div className="space-y-2.5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white print:text-black">
                  {selectedVersion.title} Edition
                </h2>
                <p className="font-body text-sm sm:text-base text-white/80 leading-relaxed max-w-4xl print:text-black/85">
                  {selectedVersion.focusSummary}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selectedVersion.keyTechnologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#D0FF35]/30 bg-[#0C0C0C]/70 px-3 py-1 font-mono text-xs text-[#D0FF35] print:border-black/30 print:bg-transparent print:text-black"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {selectedVersion.relevantProjectSlugs.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10 print:hidden">
                  <span className="font-mono text-[11px] text-white/45 uppercase tracking-wider mr-1">
                    Featured Systems in Edition:
                  </span>
                  {selectedVersion.relevantProjectSlugs.map((slug) => {
                    const project = projectsBySlug[slug];
                    if (!project) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/projects/${slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-xs font-medium text-white/85 transition-colors hover:border-[#D0FF35] hover:text-[#D0FF35]"
                      >
                        <span>{project.title}</span>
                        <ArrowRight className="size-3" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </div>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* FULL-WIDTH WARM ARCHIVAL PAPER EDITORIAL RÉSUMÉ SHEET */}
        <article
          aria-label="Full-width editorial web résumé"
          className="rounded-b-3xl bg-[#F4F4F0] text-[#0C0C0C] border border-t-0 border-white/15 px-6 sm:px-10 lg:px-14 py-8 sm:py-12 space-y-10 shadow-2xl print:rounded-none print:border-0 print:bg-white print:px-0 print:py-2 print:shadow-none print:space-y-5"
        >
          {/* Print-Only Formal CV Masthead */}
          <header className="hidden border-b-2 border-black pb-4 print:block">
            <h1 className="font-heading text-3xl font-bold text-black">
              {profile.name}
            </h1>
            <p className="text-sm font-medium text-black/85 mt-1">
              {profile.designation} · {profile.location} · {email}
            </p>
            <p className="mt-1 text-xs text-black/70 font-mono">
              LinkedIn: {social.linkedin} · GitHub: {social.github}
            </p>
          </header>

          {/* Editorial PDF Availability Notice */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-black/12 bg-[#EAE9E1] px-5 py-4 print:hidden">
            <div className="flex items-start gap-3">
              <Info
                className="size-4 shrink-0 text-[#0C0C0C] mt-0.5"
                aria-hidden="true"
              />
              <p className="font-body text-xs sm:text-sm text-[#35332E] leading-relaxed">
                <strong className="font-semibold text-[#0C0C0C]">
                  Verified PDF Policy:
                </strong>{" "}
                PDF preview and download triggers remain disabled until verified
                role-specific PDF files are attached. This full-width editorial
                broadsheet is cleanly printable at any time.
              </p>
            </div>
            <button
              type="button"
              onClick={handlePrint}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#0C0C0C] text-[#D0FF35] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#D0FF35] hover:text-[#0C0C0C] border border-[#0C0C0C] transition-colors cursor-pointer"
            >
              <Printer className="size-3.5" aria-hidden="true" />
              <span>Print CV</span>
            </button>
          </div>

          {/* SECTION I: EXECUTIVE PROFILE SUMMARY */}
          <section className="space-y-4 border-b border-black/15 pb-8 print:pb-4 print:space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-bold text-[#0C0C0C] bg-[#D0FF35] px-2 py-0.5 rounded print:bg-transparent print:border print:border-black/30">
                  SECTION I
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0C0C0C]">
                  Executive Summary
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#4C4A44] print:hidden">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {profile.location}
                </span>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 hover:text-black underline-offset-4 hover:underline"
                >
                  <Mail className="size-3.5" aria-hidden="true" />
                  {email}
                </a>
              </div>
            </div>

            <p className="font-display text-lg sm:text-xl font-medium text-[#0C0C0C] leading-snug max-w-5xl print:text-base">
              {profile.headline}
            </p>
            <p className="font-body text-sm sm:text-base text-[#3D3B36] leading-relaxed max-w-5xl print:text-xs print:text-black/85">
              {profile.summary}
            </p>
          </section>

          {/* SECTION II: CONFIRMED CAREER CHRONOLOGY (FULL-WIDTH PUBLICATION LEDGER) */}
          <section className="space-y-6 border-b border-black/15 pb-8 print:pb-4 print:space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-bold text-[#0C0C0C] bg-[#D0FF35] px-2 py-0.5 rounded print:bg-transparent print:border print:border-black/30">
                  SECTION II
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0C0C0C]">
                  Confirmed Experience ({totalCareerDuration})
                </h3>
              </div>

              <Link
                href="/experience"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0C0C0C] border-b border-[#0C0C0C] pb-0.5 hover:text-[#3A3833] print:hidden"
              >
                <span>Inspect Full Timeline</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="divide-y divide-black/12 border-t border-black/12">
              {experiences.map(({ employer, companyDuration, roleDurations }) => (
                <div key={employer.id} className="py-6 first:pt-5 last:pb-0 space-y-4 print:py-3">
                  {/* Organization Mast Row */}
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-xl font-bold text-[#0C0C0C] print:text-base">
                      {employer.company}
                      {employer.location ? (
                        <span className="font-body text-sm font-normal text-[#56534C]">
                          {" "}
                          · {employer.location}
                        </span>
                      ) : null}
                    </h4>

                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-[#0C0C0C] text-[#D0FF35] print:bg-transparent print:text-black print:border print:border-black/25">
                      {employer.totalPeriod} ({companyDuration})
                    </span>
                  </div>

                  {/* Role Progression Rows */}
                  <div className="space-y-4 pl-4 border-l-2 border-black/20">
                    {employer.roles.map((role) => (
                      <div key={role.id} className="space-y-1.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-heading text-base font-bold text-[#0C0C0C] print:text-sm">
                            {role.title}
                          </p>
                          <span className="font-mono text-xs text-[#57544D] print:text-black/75">
                            {role.period} ({roleDurations[role.id] ?? ""})
                          </span>
                        </div>
                        <ul className="list-disc space-y-1 pl-5 font-body text-xs sm:text-sm text-[#35332E] leading-relaxed print:text-black/85">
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
          </section>

          {/* SECTION III: FULL-WIDTH TECHNICAL CAPABILITIES COMPENDIUM */}
          <section className="space-y-5 border-b border-black/15 pb-8 print:pb-4 print:space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-bold text-[#0C0C0C] bg-[#D0FF35] px-2 py-0.5 rounded print:bg-transparent print:border print:border-black/30">
                  SECTION III
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0C0C0C]">
                  Technical Capabilities Index
                </h3>
              </div>

              <Link
                href="/skills"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0C0C0C] border-b border-[#0C0C0C] pb-0.5 hover:text-[#3A3833] print:hidden"
              >
                <span>Open Explorer</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="divide-y divide-black/10 border-t border-black/12">
              {skills.map((group) => (
                <div
                  key={group.id}
                  className="py-3.5 flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6 print:py-2"
                >
                  <p className="md:w-60 shrink-0 font-mono text-xs font-bold uppercase tracking-wider text-[#0C0C0C]">
                    {group.title}
                  </p>
                  <div className="flex flex-wrap gap-x-2 gap-y-1 font-body text-xs sm:text-sm text-[#383631]">
                    {group.skills.map((skill, idx) => {
                      const highlighted = selectedTechSet.has(
                        skill.toLowerCase()
                      );
                      return (
                        <span key={skill} className="inline-flex items-center">
                          <span
                            className={cn(
                              highlighted
                                ? "px-1.5 py-0.5 rounded bg-[#D0FF35] font-semibold text-[#0C0C0C] print:bg-transparent print:font-bold"
                                : ""
                            )}
                          >
                            {skill}
                          </span>
                          {idx < group.skills.length - 1 ? (
                            <span className="text-black/35 ml-1">·</span>
                          ) : null}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION IV: ACADEMIC CREDENTIALS */}
          <section className="space-y-5 print:space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-bold text-[#0C0C0C] bg-[#D0FF35] px-2 py-0.5 rounded print:bg-transparent print:border print:border-black/30">
                  SECTION IV
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0C0C0C]">
                  Academic Credentials
                </h3>
              </div>

              <Link
                href="/about#education"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0C0C0C] border-b border-[#0C0C0C] pb-0.5 hover:text-[#3A3833] print:hidden"
              >
                <span>Education Details</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="divide-y divide-black/10 border-t border-black/12">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 print:py-2"
                >
                  <div>
                    <p className="font-heading text-base font-bold text-[#0C0C0C] print:text-sm">
                      {edu.degree}
                      {edu.specialization ? ` (${edu.specialization})` : ""}
                    </p>
                    <p className="font-mono text-xs text-[#55524B]">
                      {edu.institution} · {edu.period}
                    </p>
                  </div>
                  <span className="self-start sm:self-center px-3 py-1 rounded-full bg-[#0C0C0C] text-[#D0FF35] font-mono text-xs font-bold print:bg-transparent print:text-black print:border print:border-black/30">
                    {edu.scoreLabel}: {edu.grade}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>

      {/* 3. FLOATING DOCUMENT CONTROLS DOCK */}
      {selectedVersion ? (
        <FloatingDocumentDock
          versions={versions}
          selectedVersion={selectedVersion}
          onSelectVersion={setSelectedId}
          onOpenPdfPreview={setPreviewId}
          onPrint={handlePrint}
        />
      ) : null}
    </div>
  );
}
