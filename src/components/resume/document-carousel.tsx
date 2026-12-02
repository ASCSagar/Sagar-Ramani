"use client";

import { useRef } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FileText,
} from "lucide-react";

import type { ResumeVersion } from "@/data/profile";
import { cn } from "@/lib/utils";

interface DocumentCarouselProps {
  versions: ResumeVersion[];
  selectedId: string;
  onSelectVersion: (id: string) => void;
  onOpenPdfPreview: (id: string) => void;
}

export function DocumentCarousel({
  versions,
  selectedId,
  onSelectVersion,
  onOpenPdfPreview,
}: DocumentCarouselProps) {
  const railRef = useRef<HTMLDivElement>(null);

  const selectedIndex = Math.max(
    0,
    versions.findIndex((v) => v.id === selectedId)
  );

  const scrollToCard = (index: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.children[index] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  const handleSelectByIndex = (nextIndex: number) => {
    const bounded = Math.max(0, Math.min(versions.length - 1, nextIndex));
    const target = versions[bounded];
    if (!target) return;
    onSelectVersion(target.id);
    scrollToCard(bounded);
  };

  return (
    <div className="space-y-6 print:hidden">
      {/* Carousel Masthead Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D0FF35]">
            <FileText className="size-3.5" aria-hidden="true" />
            <span>Specialized Role Editions ({versions.length})</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Select a Career Edition to Unfold
          </h2>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <span className="font-mono text-xs text-white/60">
            Edition{" "}
            <span className="text-[#D0FF35] font-bold">
              {String(selectedIndex + 1).padStart(2, "0")}
            </span>{" "}
            / {String(versions.length).padStart(2, "0")}
          </span>

          <div className="inline-flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleSelectByIndex(selectedIndex - 1)}
              disabled={selectedIndex <= 0}
              aria-label="Previous résumé edition"
              className="size-9 rounded-full border border-white/15 bg-[#121212] flex items-center justify-center text-white transition-colors hover:border-[#D0FF35] hover:text-[#D0FF35] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => handleSelectByIndex(selectedIndex + 1)}
              disabled={selectedIndex >= versions.length - 1}
              aria-label="Next résumé edition"
              className="size-9 rounded-full border border-white/15 bg-[#121212] flex items-center justify-center text-white transition-colors hover:border-[#D0FF35] hover:text-[#D0FF35] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll-Snap Magazine Edition Folio Strip */}
      <div
        ref={railRef}
        role="listbox"
        aria-label="Role-specific résumé editions"
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 pt-1 [scrollbar-width:thin] [scrollbar-color:rgba(208,255,53,0.4)_transparent]"
      >
        {versions.map((version, idx) => {
          const isSelected = version.id === selectedId;
          const hasPdf = version.pdfAvailable && Boolean(version.pdfPath);

          return (
            <div
              key={version.id}
              role="option"
              aria-selected={isSelected}
              className={cn(
                "snap-center shrink-0 w-[86vw] sm:w-[410px] rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden",
                isSelected
                  ? "bg-[#F4F4F0] text-[#0C0C0C] border-[#D0FF35] shadow-2xl"
                  : "bg-[#121212] text-[#FAF8F5] border-white/12 hover:border-white/30"
              )}
            >
              {/* Edition Spine Top Accent */}
              <div
                className={cn(
                  "h-1.5 w-full transition-colors",
                  isSelected ? "bg-[#D0FF35]" : "bg-white/10"
                )}
              />

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "font-display text-2xl font-bold tracking-tight",
                        isSelected ? "text-[#0C0C0C]" : "text-[#D0FF35]"
                      )}
                    >
                      NO. {String(idx + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={cn(
                        "px-2.5 py-0.5 rounded-full border font-mono text-[10px] uppercase tracking-wider font-semibold",
                        hasPdf
                          ? isSelected
                            ? "bg-[#0C0C0C] text-[#D0FF35] border-[#0C0C0C]"
                            : "bg-[#D0FF35]/15 text-[#D0FF35] border-[#D0FF35]/40"
                          : isSelected
                          ? "bg-black/8 text-[#4F4D47] border-black/15"
                          : "bg-white/5 text-white/60 border-white/15"
                      )}
                    >
                      {hasPdf ? "PDF Ready" : "Pending Verified PDF"}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <p
                      className={cn(
                        "font-mono text-[10px] uppercase tracking-[0.14em]",
                        isSelected ? "text-[#58554E]" : "text-white/45"
                      )}
                    >
                      {version.targetRole}
                    </p>
                    <h3
                      className={cn(
                        "font-display text-2xl font-bold tracking-tight",
                        isSelected ? "text-[#0C0C0C]" : "text-white"
                      )}
                    >
                      {version.title}
                    </h3>
                    <p
                      className={cn(
                        "font-body text-xs sm:text-sm leading-relaxed",
                        isSelected ? "text-[#383631]" : "text-white/70"
                      )}
                    >
                      {version.focusSummary}
                    </p>
                  </div>

                  {/* Stack Focus Strip */}
                  <div className="flex flex-wrap gap-1.5">
                    {version.keyTechnologies.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className={cn(
                          "px-2.5 py-0.5 rounded-full border font-mono text-[10px]",
                          isSelected
                            ? "bg-[#E7E5DC] text-[#0C0C0C] border-black/10"
                            : "bg-black/40 text-white/75 border-white/10"
                        )}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Bottom Action Row */}
                <div
                  className={cn(
                    "pt-4 border-t space-y-3",
                    isSelected ? "border-black/12" : "border-white/10"
                  )}
                >
                  <p
                    className={cn(
                      "truncate font-mono text-[10px]",
                      isSelected ? "text-[#5C5953]" : "text-white/40"
                    )}
                  >
                    File: {version.expectedFilename}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectByIndex(idx)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors cursor-pointer",
                        isSelected
                          ? "bg-[#0C0C0C] text-[#D0FF35]"
                          : "bg-white/8 text-white hover:bg-[#D0FF35] hover:text-[#0C0C0C]"
                      )}
                    >
                      {isSelected ? (
                        <>
                          <CheckCircle2 className="size-3.5" aria-hidden="true" />
                          <span>Active Edition</span>
                        </>
                      ) : (
                        <span>Read Edition</span>
                      )}
                    </button>

                    <div className="flex items-center gap-1.5">
                      {hasPdf && version.pdfPath ? (
                        <>
                          <button
                            type="button"
                            onClick={() => onOpenPdfPreview(version.id)}
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full border px-3 py-1.5 font-mono text-[11px] cursor-pointer transition-colors",
                              isSelected
                                ? "border-black/20 text-[#0C0C0C] hover:bg-black/10"
                                : "border-white/15 text-white hover:border-[#D0FF35] hover:text-[#D0FF35]"
                            )}
                          >
                            <Eye className="size-3" aria-hidden="true" />
                            <span>Preview</span>
                          </button>
                          <a
                            href={version.pdfPath}
                            download={version.expectedFilename}
                            className="inline-flex items-center gap-1 rounded-full bg-[#D0FF35] px-3 py-1.5 font-mono text-[11px] font-bold text-[#0C0C0C] hover:brightness-105"
                          >
                            <Download className="size-3" aria-hidden="true" />
                            <span>PDF</span>
                          </a>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            disabled
                            title="Verified PDF pending attachment"
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 font-mono text-[10px] cursor-not-allowed",
                              isSelected
                                ? "border-black/15 text-black/35"
                                : "border-white/10 text-white/30"
                            )}
                          >
                            <Eye className="size-3" aria-hidden="true" />
                            <span>Preview</span>
                          </button>
                          <button
                            type="button"
                            disabled
                            title="Verified PDF pending attachment"
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 font-mono text-[10px] cursor-not-allowed",
                              isSelected
                                ? "border-black/15 text-black/35"
                                : "border-white/10 text-white/30"
                            )}
                          >
                            <Download className="size-3" aria-hidden="true" />
                            <span>PDF</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edition Quick Dots Strip */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {versions.map((version, idx) => {
          const active = version.id === selectedId;
          return (
            <button
              key={version.id}
              type="button"
              onClick={() => handleSelectByIndex(idx)}
              aria-label={`Select ${version.title} edition`}
              className={cn(
                "px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider border transition-all cursor-pointer",
                active
                  ? "bg-[#D0FF35] text-[#0C0C0C] border-[#D0FF35] font-bold"
                  : "bg-[#121212] text-white/60 border-white/12 hover:text-white hover:border-white/30"
              )}
            >
              0{idx + 1} · {version.title.replace(" Developer", "")}
            </button>
          );
        })}
      </div>
    </div>
  );
}
