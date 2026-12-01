import { Cpu, Layers, Workflow } from "lucide-react";

import { projectKindLabels, type ProjectEntry } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ConceptualPreviewProps {
  project: ProjectEntry;
  compact?: boolean;
  className?: string;
}

export function ConceptualPreview({
  project,
  compact = false,
  className,
}: ConceptualPreviewProps) {
  const Icon =
    project.kind === "platform" ? Layers : project.kind === "service" ? Workflow : Cpu;

  if (compact) {
    return (
      <div
        className={cn(
          "relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#101010] p-4 flex items-center justify-center",
          className
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.22) 1px, transparent 0)",
            backgroundSize: "18px 18px",
          }}
        />
        <div className="pointer-events-none absolute -top-12 right-6 size-32 rounded-full bg-[#D0FF35]/10 blur-3xl" />

        <div className="absolute top-3.5 left-3.5 z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[10px] tracking-widest uppercase text-white/70 backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-[#D0FF35]" />
            Conceptual Preview
          </span>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-2 text-center">
          <div className="flex size-12 items-center justify-center rounded-xl border border-[#D0FF35]/30 bg-white/[0.04] text-[#D0FF35] shadow-sm backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
            <Icon className="size-5" aria-hidden="true" />
          </div>
          <span className="font-mono text-[10px] tracking-widest text-white/50 uppercase">
            {project.category}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-[#101010] p-6 sm:p-10",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="pointer-events-none absolute -bottom-16 -right-16 size-64 rounded-full bg-[#D0FF35]/10 blur-3xl" />

      <div className="relative z-10 flex flex-col justify-between gap-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[10px] tracking-widest uppercase text-white/70">
            <span className="size-1.5 rounded-full bg-[#D0FF35]" />
            Conceptual Preview
          </span>
          <span className="font-mono text-xs tracking-wider text-white/50 uppercase">
            {projectKindLabels[project.kind]}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-[#D0FF35]/35 bg-[#D0FF35]/10 text-[#D0FF35]">
            <Icon className="size-6" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate font-heading text-base sm:text-lg font-bold text-white">
              {project.title}
            </p>
            <p className="truncate font-mono text-xs text-white/60">
              {project.employer} · {project.category}
            </p>
          </div>
        </div>

        {project.moduleSlugs && project.moduleSlugs.length > 0 ? (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
            {project.moduleSlugs.map((modSlug) => (
              <span
                key={modSlug}
                className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-white/70"
              >
                {modSlug}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
