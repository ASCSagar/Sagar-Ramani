"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Info,
  Printer,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { MagneticButton } from "@/components/animations/magnetic-button";
import { useAnimationSettings } from "@/components/providers/animation-provider";
import { MOTION_EASES } from "@/config/motion";
import type { ResumeVersion } from "@/data/profile";
import type { ProjectEntry } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ResumeCenterProps {
  versions: ResumeVersion[];
  projectsBySlug: Record<string, ProjectEntry>;
}

export function ResumeCenter({ versions, projectsBySlug }: ResumeCenterProps) {
  const [selectedId, setSelectedId] = useState<string>(versions[0]?.id ?? "");
  const [previewId, setPreviewId] = useState<string | null>(null);
  const { shouldReduceMotion } = useAnimationSettings();

  const selectedVersion = versions.find((v) => v.id === selectedId) ?? versions[0];
  const previewVersion = versions.find((v) => v.id === previewId && v.pdfAvailable && v.pdfPath);

  return (
    <div className="space-y-10">
      {/* Action & Availability Bar */}
      <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#D0FF35]/30 bg-[#D0FF35]/[0.04] p-6 sm:flex-row sm:items-center print:hidden">
        <div className="space-y-1.5">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#D0FF35]">
            <Info className="size-4" aria-hidden="true" />
            Verified PDF Availability
          </p>
          <p className="font-body text-xs sm:text-sm leading-relaxed text-white/75 max-w-2xl">
            PDF preview and download buttons remain disabled until verified role-specific PDFs are attached. You can inspect each role track or print the structured web résumé below.
          </p>
        </div>

        <MagneticButton>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D0FF35] px-6 py-3 font-mono text-xs font-bold text-[#0C0C0C] uppercase tracking-wider hover:bg-white transition-colors cursor-pointer active:scale-95"
          >
            <Printer className="size-4" aria-hidden="true" />
            <span>Print Web Résumé</span>
          </button>
        </MagneticButton>
      </div>

      {/* Role-Specific Résumé Tracks */}
      <section aria-labelledby="resume-versions-heading" className="space-y-6 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
          <h2 id="resume-versions-heading" className="font-heading text-xl sm:text-2xl font-bold text-white">
            Approved Role-Specific Résumé Versions ({versions.length})
          </h2>
          <span className="font-mono text-xs text-white/60">
            Active Focus: <span className="text-[#D0FF35] font-semibold">{selectedVersion?.title}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {versions.map((version, index) => {
            const isSelected = version.id === selectedVersion?.id;
            const hasPdf = version.pdfAvailable && Boolean(version.pdfPath);

            return (
              <motion.div
                key={version.id}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                transition={{ duration: 0.18 }}
                className="h-full"
              >
                <div
                  className={cn(
                    "flex h-full flex-col justify-between rounded-2xl border p-6 transition-all duration-300",
                    isSelected
                      ? "border-[#D0FF35]/60 bg-[#D0FF35]/[0.03]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/25"
                  )}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#D0FF35]">
                        0{index + 1}
                      </span>
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase",
                          hasPdf
                            ? "border-[#D0FF35]/40 bg-[#D0FF35]/10 text-[#D0FF35]"
                            : "border-white/15 bg-white/5 text-white/60"
                        )}
                      >
                        {hasPdf ? "PDF Ready" : "Pending Verified PDF"}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-heading text-lg font-bold text-white">
                        {version.title}
                      </h3>
                      <p className="font-body text-xs leading-relaxed text-white/65">
                        {version.focusSummary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {version.keyTechnologies.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-white/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <p className="truncate font-mono text-[11px] text-white/40 pt-1">
                      File: {version.expectedFilename}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedId(version.id)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-all cursor-pointer",
                        isSelected
                          ? "bg-[#D0FF35] text-[#0C0C0C]"
                          : "border border-white/15 bg-white/5 text-white/80 hover:border-[#D0FF35] hover:text-[#D0FF35]"
                      )}
                    >
                      {isSelected ? (
                        <>
                          <CheckCircle2 className="size-3.5" aria-hidden="true" />
                          <span>Focused</span>
                        </>
                      ) : (
                        <span>Focus Summary</span>
                      )}
                    </button>

                    <div className="flex items-center gap-1.5">
                      {hasPdf && version.pdfPath ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setPreviewId(version.id)}
                            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white hover:border-[#D0FF35] hover:text-[#D0FF35] cursor-pointer"
                          >
                            <Eye className="size-3" aria-hidden="true" />
                            <span>Preview</span>
                          </button>
                          <a
                            href={version.pdfPath}
                            download={version.expectedFilename}
                            className="inline-flex items-center gap-1 rounded-full bg-[#D0FF35] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#0C0C0C] hover:bg-white"
                          >
                            <Download className="size-3" aria-hidden="true" />
                            <span>Download</span>
                          </a>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            disabled
                            className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 font-mono text-[11px] text-white/30 cursor-not-allowed"
                          >
                            <Eye className="size-3" aria-hidden="true" />
                            <span>Preview</span>
                          </button>
                          <button
                            type="button"
                            disabled
                            className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 font-mono text-[11px] text-white/30 cursor-not-allowed"
                          >
                            <Download className="size-3" aria-hidden="true" />
                            <span>PDF</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* PDF Preview Panel */}
      <AnimatePresence>
        {previewVersion && previewVersion.pdfPath ? (
          <motion.div
            key={previewVersion.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: MOTION_EASES.framer.out }}
            className="rounded-2xl border border-[#D0FF35]/40 bg-white/[0.03] p-6 space-y-4 print:hidden"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="inline-flex items-center gap-2 font-heading text-base font-bold text-white">
                <FileText className="size-4 text-[#D0FF35]" aria-hidden="true" />
                <span>PDF Preview: {previewVersion.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewId(null)}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 font-mono text-xs text-white/70 hover:text-white cursor-pointer"
              >
                <X className="size-3.5" />
                <span>Close Preview</span>
              </button>
            </div>
            <object
              data={previewVersion.pdfPath}
              type="application/pdf"
              className="h-[600px] w-full rounded-xl border border-white/15 bg-black"
            >
              <p className="text-sm text-white/60">
                Inline PDF preview is unavailable in this browser. Use the Download link instead.
              </p>
            </object>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Focused Role Highlight Banner */}
      <AnimatePresence mode="wait">
        {selectedVersion ? (
          <motion.div
            key={selectedVersion.id}
            initial={shouldReduceMotion ? false : { opacity: 0.6, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: MOTION_EASES.framer.out }}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-5 print:border print:border-black/20 print:bg-white print:text-black"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 print:border-black/15">
              <span className="rounded-full border border-[#D0FF35]/35 bg-[#D0FF35]/10 px-3.5 py-1 font-mono text-xs font-semibold text-[#D0FF35] print:border-black/30 print:bg-transparent print:text-black">
                Role Focus: {selectedVersion.targetRole}
              </span>
              <span className="font-mono text-xs text-white/50 print:text-black/60">
                {selectedVersion.pdfAvailable ? "Verified PDF Attached" : "Web Summary Active"}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-heading text-xl font-bold text-white print:text-black">
                {selectedVersion.title} Track
              </h3>
              <p className="font-body text-sm text-white/70 leading-relaxed print:text-black/80">
                {selectedVersion.focusSummary}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {selectedVersion.keyTechnologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white/80 print:border-black/25 print:text-black"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10 print:hidden">
              <span className="font-mono text-xs text-white/40 uppercase tracking-wider mr-1">
                Highlighted Projects:
              </span>
              {selectedVersion.relevantProjectSlugs.map((slug) => {
                const project = projectsBySlug[slug];
                if (!project) return null;
                return (
                  <Link
                    key={slug}
                    href={`/projects/${slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono text-xs font-medium text-white/80 transition-colors hover:border-[#D0FF35] hover:text-[#D0FF35]"
                  >
                    <span>{project.title}</span>
                    <ArrowRight className="size-3" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
