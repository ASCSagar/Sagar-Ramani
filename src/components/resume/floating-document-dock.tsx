"use client";

import { useState } from "react";
import {
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Printer,
} from "lucide-react";

import type { ResumeVersion } from "@/data/profile";
import { cn } from "@/lib/utils";

interface FloatingDocumentDockProps {
  versions: ResumeVersion[];
  selectedVersion: ResumeVersion;
  onSelectVersion: (id: string) => void;
  onOpenPdfPreview: (id: string) => void;
  onPrint: () => void;
}

export function FloatingDocumentDock({
  versions,
  selectedVersion,
  onSelectVersion,
  onOpenPdfPreview,
  onPrint,
}: FloatingDocumentDockProps) {
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const currentIndex = Math.max(
    0,
    versions.findIndex((v) => v.id === selectedVersion.id)
  );
  const hasPdf =
    selectedVersion.pdfAvailable && Boolean(selectedVersion.pdfPath);

  const stepEdition = (delta: number) => {
    const nextIdx = Math.max(
      0,
      Math.min(versions.length - 1, currentIndex + delta)
    );
    const target = versions[nextIdx];
    if (target) {
      onSelectVersion(target.id);
    }
  };

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-[94vw] print:hidden">
      {/* Compact Edition Quick-Jump Popover */}
      {switcherOpen && (
        <div className="mb-2.5 mx-auto w-72 sm:w-80 rounded-2xl border border-white/15 bg-[#111111]/95 backdrop-blur-xl p-2 shadow-2xl space-y-1">
          <div className="px-3 py-1.5 border-b border-white/10 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
            Switch Résumé Edition
          </div>
          {versions.map((ver, idx) => {
            const active = ver.id === selectedVersion.id;
            return (
              <button
                key={ver.id}
                type="button"
                onClick={() => {
                  onSelectVersion(ver.id);
                  setSwitcherOpen(false);
                }}
                className={cn(
                  "w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl font-mono text-xs transition-colors cursor-pointer",
                  active
                    ? "bg-[#D0FF35] text-[#0C0C0C] font-bold"
                    : "text-white/80 hover:bg-white/8"
                )}
              >
                <span className="truncate">
                  0{idx + 1}. {ver.title}
                </span>
                <span
                  className={cn(
                    "text-[9px] uppercase",
                    active ? "text-[#0C0C0C]/75" : "text-white/40"
                  )}
                >
                  {ver.pdfAvailable ? "PDF" : "Web"}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Floating Command Bar */}
      <div className="flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/18 bg-[#0E0E0E]/92 backdrop-blur-xl px-2.5 sm:px-3.5 py-2 shadow-2xl">
        {/* Prev/Next Edition Arrows + Track Selector */}
        <button
          type="button"
          onClick={() => stepEdition(-1)}
          disabled={currentIndex <= 0}
          aria-label="Previous edition"
          className="size-8 rounded-full flex items-center justify-center text-white/75 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronLeft className="size-4" />
        </button>

        <button
          type="button"
          onClick={() => setSwitcherOpen((prev) => !prev)}
          aria-expanded={switcherOpen}
          className="inline-flex items-center gap-2 rounded-full bg-white/8 border border-white/12 px-3 py-1.5 font-mono text-[11px] text-white hover:border-[#D0FF35] transition-colors cursor-pointer"
        >
          <span className="text-[#D0FF35] font-bold">
            0{currentIndex + 1}/{versions.length}
          </span>
          <span className="hidden sm:inline truncate max-w-[140px]">
            {selectedVersion.title}
          </span>
        </button>

        <button
          type="button"
          onClick={() => stepEdition(1)}
          disabled={currentIndex >= versions.length - 1}
          aria-label="Next edition"
          className="size-8 rounded-full flex items-center justify-center text-white/75 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronRight className="size-4" />
        </button>

        <span className="h-5 w-px bg-white/15 mx-0.5" aria-hidden="true" />

        {/* PDF Availability / Action Control */}
        {hasPdf && selectedVersion.pdfPath ? (
          <>
            <button
              type="button"
              onClick={() => onOpenPdfPreview(selectedVersion.id)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] text-white hover:border-[#D0FF35] hover:text-[#D0FF35] cursor-pointer"
            >
              <Eye className="size-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Preview</span>
            </button>
            <a
              href={selectedVersion.pdfPath}
              download={selectedVersion.expectedFilename}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] text-white hover:border-[#D0FF35] hover:text-[#D0FF35]"
            >
              <Download className="size-3.5" aria-hidden="true" />
              <span className="hidden md:inline">PDF</span>
            </a>
          </>
        ) : (
          <button
            type="button"
            disabled
            title="Verified PDF pending attachment"
            className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1.5 font-mono text-[10px] text-white/35 cursor-not-allowed"
          >
            <Download className="size-3" aria-hidden="true" />
            <span className="hidden sm:inline">PDF Pending</span>
          </button>
        )}

        {/* Print Action */}
        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#D0FF35] px-3.5 sm:px-4 py-1.5 font-mono text-[11px] font-bold text-[#0C0C0C] uppercase tracking-wider hover:bg-white transition-colors cursor-pointer"
        >
          <Printer className="size-3.5" aria-hidden="true" />
          <span>Print</span>
        </button>

        {/* Scroll to Top */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="size-8 rounded-full border border-white/15 flex items-center justify-center text-white/75 hover:border-[#D0FF35] hover:text-[#D0FF35] transition-colors cursor-pointer"
        >
          <ArrowUp className="size-3.5" />
        </button>
      </div>
    </div>
  );
}
