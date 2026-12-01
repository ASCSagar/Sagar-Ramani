"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ExternalLink,
  Layers,
  LayoutGrid,
  List,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { Flip, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { TiltCard } from "@/components/effects/spotlight-card";
import { MagneticButton } from "@/components/animations/magnetic-button";
import {
  AnimatedConceptualPreview,
  type ConceptualSurfaceTheme,
} from "@/components/projects/animated-conceptual-preview";
import type { ProjectEntry } from "@/data/projects";

interface ProjectsCatalogProps {
  topLevelProjects: ProjectEntry[];
  modulesByPlatform: Record<string, ProjectEntry[]>;
  totalPublishedCount: number;
}

type CardSurfaceVariant = "paper" | "noir" | "lime";

interface EditorialSlotConfig {
  colSpanClass: string;
  surface: CardSurfaceVariant;
  previewTheme: ConceptualSurfaceTheme;
  isFlagshipSplit: boolean;
}

function getEditorialSlotConfig(
  index: number,
  total: number,
  project: ProjectEntry
): EditorialSlotConfig {
  if (total === 1 || (index === 0 && project.kind === "platform")) {
    return {
      colSpanClass: "lg:col-span-12",
      surface: "paper",
      previewTheme: "dark",
      isFlagshipSplit: true,
    };
  }

  const pattern = index % 4;
  switch (pattern) {
    case 1:
      return {
        colSpanClass: "lg:col-span-7",
        surface: "noir",
        previewTheme: "dark",
        isFlagshipSplit: false,
      };
    case 2:
      return {
        colSpanClass: "lg:col-span-5 lg:mt-10",
        surface: "lime",
        previewTheme: "lime",
        isFlagshipSplit: false,
      };
    case 3:
      return {
        colSpanClass: "lg:col-span-5",
        surface: "noir",
        previewTheme: "dark",
        isFlagshipSplit: false,
      };
    default:
      return {
        colSpanClass: "lg:col-span-7 lg:-mt-4",
        surface: "paper",
        previewTheme: "light",
        isFlagshipSplit: false,
      };
  }
}

const SURFACE_CLASSES: Record<
  CardSurfaceVariant,
  {
    wrapper: string;
    indexNum: string;
    employerBadge: string;
    featuredBadge: string;
    categoryBadge: string;
    title: string;
    description: string;
    techChip: string;
    moduleContainer: string;
    moduleHeading: string;
    moduleChipDefault: string;
    moduleChipActive: string;
    footerBorder: string;
    primaryBtn: string;
    secondaryBtn: string;
    spotlight: string;
  }
> = {
  paper: {
    wrapper:
      "bg-[#F4F4F0] text-[#0C0C0C] border-black/10 hover:border-[#0C0C0C]/45",
    indexNum: "text-[#0C0C0C]/20",
    employerBadge: "bg-[#0C0C0C] text-[#D0FF35] border-[#0C0C0C]",
    featuredBadge: "bg-[#D0FF35] text-[#0C0C0C] border-[#0C0C0C]/20",
    categoryBadge: "bg-black/6 text-[#4A4945] border-black/12",
    title: "text-[#0C0C0C] group-hover:text-black",
    description: "text-[#403F3B]",
    techChip: "bg-[#E9E8E1] text-[#0C0C0C] border-black/10",
    moduleContainer: "bg-[#EAE9E2] border-black/10",
    moduleHeading: "text-[#0C0C0C]",
    moduleChipDefault:
      "bg-[#FAF8F5] text-[#2C2B28] border-black/12 hover:border-[#0C0C0C] hover:bg-[#D0FF35]",
    moduleChipActive: "bg-[#0C0C0C] text-[#D0FF35] border-[#0C0C0C]",
    footerBorder: "border-black/10",
    primaryBtn:
      "bg-[#0C0C0C] text-[#FAF8F5] hover:bg-[#D0FF35] hover:text-[#0C0C0C]",
    secondaryBtn:
      "bg-[#FAF8F5] text-[#0C0C0C] border-black/15 hover:border-[#0C0C0C]",
    spotlight: "rgba(12, 12, 12, 0.06)",
  },
  noir: {
    wrapper:
      "bg-[#0D0D0D] text-[#FAF8F5] border-white/10 hover:border-[#D0FF35]/55",
    indexNum: "text-white/15",
    employerBadge: "bg-white/6 text-[#FAF8F5] border-white/12",
    featuredBadge: "bg-[#D0FF35] text-[#0C0C0C] border-[#D0FF35]",
    categoryBadge: "bg-white/4 text-[#A09D97] border-white/10",
    title: "text-[#FAF8F5] group-hover:text-[#D0FF35]",
    description: "text-[#A09D97]",
    techChip: "bg-[#161616] text-[#D6D3CD] border-white/10",
    moduleContainer: "bg-[#141414] border-white/10",
    moduleHeading: "text-[#FAF8F5]",
    moduleChipDefault:
      "bg-[#0C0C0C] text-[#FAF8F5] border-white/12 hover:border-[#D0FF35]/55",
    moduleChipActive: "bg-[#D0FF35] text-[#0C0C0C] border-[#D0FF35]",
    footerBorder: "border-white/10",
    primaryBtn: "bg-[#D0FF35] text-[#0C0C0C] hover:bg-[#FAF8F5]",
    secondaryBtn:
      "bg-[#161616] text-[#FAF8F5] border-white/15 hover:border-[#D0FF35]/60",
    spotlight: "rgba(208, 255, 53, 0.1)",
  },
  lime: {
    wrapper:
      "bg-[#12160C] text-[#FAF8F5] border-[#D0FF35]/30 hover:border-[#D0FF35]",
    indexNum: "text-[#D0FF35]/20",
    employerBadge: "bg-[#D0FF35]/14 text-[#D0FF35] border-[#D0FF35]/35",
    featuredBadge: "bg-[#D0FF35] text-[#0C0C0C] border-[#D0FF35]",
    categoryBadge: "bg-black/35 text-[#D8DFBD] border-[#D0FF35]/20",
    title: "text-[#FAF8F5] group-hover:text-[#D0FF35]",
    description: "text-[#CBD0B8]",
    techChip: "bg-[#1A2011] text-[#E6EBD2] border-[#D0FF35]/20",
    moduleContainer: "bg-[#171C0F] border-[#D0FF35]/25",
    moduleHeading: "text-[#D0FF35]",
    moduleChipDefault:
      "bg-[#10140A] text-[#FAF8F5] border-[#D0FF35]/25 hover:border-[#D0FF35]",
    moduleChipActive: "bg-[#D0FF35] text-[#0C0C0C] border-[#D0FF35]",
    footerBorder: "border-[#D0FF35]/20",
    primaryBtn: "bg-[#D0FF35] text-[#0C0C0C] hover:bg-[#FAF8F5]",
    secondaryBtn:
      "bg-[#1A2011] text-[#FAF8F5] border-[#D0FF35]/35 hover:border-[#D0FF35]",
    spotlight: "rgba(208, 255, 53, 0.14)",
  },
};

export function ProjectsCatalog({
  topLevelProjects,
  modulesByPlatform,
  totalPublishedCount,
}: ProjectsCatalogProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const shouldReduceMotion = Boolean(useReducedMotion());

  const gridRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const floatingPreviewRef = useRef<HTMLDivElement>(null);
  const quickXRef = useRef<((val: number) => void) | null>(null);
  const quickYRef = useRef<((val: number) => void) | null>(null);

  const [hoveredModuleSlug, setHoveredModuleSlug] = useState<string | null>(null);
  const [hoveredListProject, setHoveredListProject] =
    useState<ProjectEntry | null>(null);

  const query = searchParams.get("q") ?? "";
  const selectedCompany = searchParams.get("company") ?? "ALL";
  const selectedCategory = searchParams.get("category") ?? "ALL";
  const selectedIndustry = searchParams.get("industry") ?? "ALL";
  const selectedTech = searchParams.get("tech") ?? "ALL";
  const featuredOnly = searchParams.get("featured") === "true";
  const viewMode = searchParams.get("view") === "list" ? "list" : "grid";

  const captureFlipState = () => {
    if (shouldReduceMotion || !gridRef.current) return;
    const targets = gridRef.current.querySelectorAll("[data-flip-card]");
    if (targets.length > 0) {
      flipStateRef.current = Flip.getState(targets);
    }
  };

  const updateParams = (
    updates: Record<string, string | null>,
    withFlip = false
  ) => {
    if (withFlip) captureFlipState();
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (!value || value === "ALL" || value === "false") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const facets = useMemo(() => {
    const companies = Array.from(
      new Set(topLevelProjects.map((p) => p.employer))
    );
    const categories = Array.from(
      new Set(topLevelProjects.map((p) => p.category))
    );
    const industries = Array.from(
      new Set(
        topLevelProjects
          .map((p) => p.industry)
          .filter((ind): ind is string => Boolean(ind))
      )
    );
    const technologies = Array.from(
      new Set(topLevelProjects.flatMap((p) => p.technologies))
    ).sort();

    return { companies, categories, industries, technologies };
  }, [topLevelProjects]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();

    return topLevelProjects.filter((project) => {
      if (featuredOnly && !project.featured) return false;
      if (selectedCompany !== "ALL" && project.employer !== selectedCompany) {
        return false;
      }
      if (selectedCategory !== "ALL" && project.category !== selectedCategory) {
        return false;
      }
      if (selectedIndustry !== "ALL" && project.industry !== selectedIndustry) {
        return false;
      }
      if (
        selectedTech !== "ALL" &&
        !project.technologies.includes(selectedTech)
      ) {
        return false;
      }

      if (q) {
        const groupedModules = modulesByPlatform[project.slug] ?? [];
        const haystack = [
          project.title,
          project.shortDescription,
          project.employer,
          project.category,
          project.industry ?? "",
          ...project.technologies,
          ...groupedModules.map((m) => m.title),
        ]
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [
    topLevelProjects,
    modulesByPlatform,
    query,
    selectedCompany,
    selectedCategory,
    selectedIndustry,
    selectedTech,
    featuredOnly,
  ]);

  const hasActiveFilters =
    Boolean(query) ||
    selectedCompany !== "ALL" ||
    selectedCategory !== "ALL" ||
    selectedIndustry !== "ALL" ||
    selectedTech !== "ALL" ||
    featuredOnly;

  // GSAP Flip layout transition (Grid <-> List and filter reflow without hiding text)
  useLayoutEffect(() => {
    if (!flipStateRef.current) {
      return;
    }
    const state = flipStateRef.current;
    flipStateRef.current = null;
    Flip.from(state, {
      duration: 0.45,
      ease: "power3.out",
      scale: false,
      nested: true,
    });
  }, [filteredProjects.length, viewMode]);

  // Subtle bidirectional scroll parallax on editorial visual containers (zero text fade!)
  useGSAP(
    () => {
      if (shouldReduceMotion || viewMode !== "grid" || !gridRef.current) return;

      const visualFrames = gsap.utils.toArray<HTMLElement>(
        "[data-parallax-frame]",
        gridRef.current
      );

      const triggers: ScrollTrigger[] = [];
      visualFrames.forEach((frame, idx) => {
        const tween = gsap.fromTo(
          frame,
          { y: idx % 2 === 0 ? 12 : -10 },
          {
            y: idx % 2 === 0 ? -12 : 10,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          }
        );
        if (tween.scrollTrigger) {
          triggers.push(tween.scrollTrigger);
        }
      });

      return () => {
        triggers.forEach((st) => st.kill());
      };
    },
    { scope: gridRef, dependencies: [viewMode, filteredProjects.length, shouldReduceMotion] }
  );

  // Cursor-following floating preview setup for List View
  useEffect(() => {
    const el = floatingPreviewRef.current;
    if (!el || shouldReduceMotion || viewMode !== "list") return;

    quickXRef.current = gsap.quickTo(el, "x", {
      duration: 0.35,
      ease: "power3.out",
    });
    quickYRef.current = gsap.quickTo(el, "y", {
      duration: 0.35,
      ease: "power3.out",
    });

    return () => {
      quickXRef.current = null;
      quickYRef.current = null;
    };
  }, [viewMode, shouldReduceMotion]);

  const handleListPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      shouldReduceMotion ||
      viewMode !== "list" ||
      e.pointerType !== "mouse" ||
      !quickXRef.current ||
      !quickYRef.current
    ) {
      return;
    }

    const previewWidth = 360;
    const previewHeight = 230;
    const offset = 26;
    const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
    const vh = typeof window !== "undefined" ? window.innerHeight : 800;

    const rawX = e.clientX + offset;
    const clampedX =
      rawX + previewWidth > vw - 20 ? e.clientX - previewWidth - offset : rawX;
    const rawY = e.clientY - previewHeight * 0.45;
    const clampedY = Math.max(24, Math.min(vh - previewHeight - 24, rawY));

    quickXRef.current(clampedX);
    quickYRef.current(clampedY);
  };

  const clearFilters = () => {
    captureFlipState();
    router.replace(
      viewMode === "list" ? `${pathname}?view=list` : pathname,
      { scroll: false }
    );
  };

  return (
    <section
      aria-label="Projects Exhibition Catalog"
      className="space-y-8 sm:space-y-10"
    >
      {/* Controls & Filtering Toolbar */}
      <div className="p-4 sm:p-6 rounded-2xl bg-[#111111]/95 border border-white/10 space-y-5">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-xl">
            <Search
              className="w-4 h-4 text-[#A09D97] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) =>
                updateParams({ q: e.target.value || null }, true)
              }
              placeholder="Search projects, modules, companies, or technologies..."
              aria-label="Search projects"
              className="w-full h-11 pl-10 pr-10 rounded-xl bg-[#0C0C0C] border border-white/15 text-sm text-[#FAF8F5] placeholder:text-[#78756F] focus:outline-none focus:border-[#D0FF35]"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateParams({ q: null }, true)}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A09D97] hover:text-[#FAF8F5] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Right Controls: Featured Toggle + Exhibition Grid/List Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                updateParams(
                  { featured: featuredOnly ? null : "true" },
                  true
                )
              }
              aria-pressed={featuredOnly}
              className={`inline-flex items-center gap-2 h-10 px-4 rounded-xl text-xs font-mono uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                featuredOnly
                  ? "bg-[#D0FF35] text-[#0C0C0C] border-[#D0FF35] font-semibold"
                  : "bg-[#0C0C0C] text-[#FAF8F5] border-white/15 hover:border-[#D0FF35]/60"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Featured Only
            </button>

            <div
              className="inline-flex rounded-xl bg-[#0C0C0C] border border-white/15 p-1"
              role="group"
              aria-label="Layout view switcher"
            >
              <button
                type="button"
                onClick={() => updateParams({ view: null }, true)}
                aria-pressed={viewMode === "grid"}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-[#D0FF35] text-[#0C0C0C] font-semibold"
                    : "text-[#A09D97] hover:text-[#FAF8F5]"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                Grid
              </button>
              <button
                type="button"
                onClick={() => {
                  setHoveredListProject(null);
                  updateParams({ view: "list" }, true);
                }}
                aria-pressed={viewMode === "list"}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  viewMode === "list"
                    ? "bg-[#D0FF35] text-[#0C0C0C] font-semibold"
                    : "text-[#A09D97] hover:text-[#FAF8F5]"
                }`}
              >
                <List className="w-3.5 h-3.5" aria-hidden="true" />
                List
              </button>
            </div>
          </div>
        </div>

        {/* Company Quick Chips + Dropdown Facets */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pt-3 border-t border-white/8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#78756F] mr-1">
              Company:
            </span>
            <button
              type="button"
              onClick={() => updateParams({ company: null }, true)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono transition-colors border cursor-pointer ${
                selectedCompany === "ALL"
                  ? "bg-[#FAF8F5] text-[#0C0C0C] border-[#FAF8F5] font-semibold"
                  : "bg-[#0C0C0C] text-[#A09D97] border-white/12 hover:text-[#FAF8F5]"
              }`}
            >
              All ({topLevelProjects.length})
            </button>
            {facets.companies.map((company) => (
              <button
                key={company}
                type="button"
                onClick={() =>
                  updateParams(
                    { company: selectedCompany === company ? null : company },
                    true
                  )
                }
                className={`px-3 py-1.5 rounded-full text-xs font-mono transition-colors border cursor-pointer ${
                  selectedCompany === company
                    ? "bg-[#D0FF35] text-[#0C0C0C] border-[#D0FF35] font-semibold"
                    : "bg-[#0C0C0C] text-[#A09D97] border-white/12 hover:text-[#FAF8F5]"
                }`}
              >
                {company}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <select
              aria-label="Filter by category"
              value={selectedCategory}
              onChange={(e) =>
                updateParams(
                  { category: e.target.value === "ALL" ? null : e.target.value },
                  true
                )
              }
              className="h-9 px-3 rounded-lg bg-[#0C0C0C] border border-white/12 text-xs font-mono text-[#FAF8F5] focus:outline-none focus:border-[#D0FF35]"
            >
              <option value="ALL">Category: All</option>
              {facets.categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by industry"
              value={selectedIndustry}
              onChange={(e) =>
                updateParams(
                  { industry: e.target.value === "ALL" ? null : e.target.value },
                  true
                )
              }
              className="h-9 px-3 rounded-lg bg-[#0C0C0C] border border-white/12 text-xs font-mono text-[#FAF8F5] focus:outline-none focus:border-[#D0FF35]"
            >
              <option value="ALL">Industry: All</option>
              {facets.industries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by technology"
              value={selectedTech}
              onChange={(e) =>
                updateParams(
                  { tech: e.target.value === "ALL" ? null : e.target.value },
                  true
                )
              }
              className="h-9 px-3 rounded-lg bg-[#0C0C0C] border border-white/12 text-xs font-mono text-[#FAF8F5] focus:outline-none focus:border-[#D0FF35]"
            >
              <option value="ALL">Tech: All</option>
              {facets.technologies.map((tech) => (
                <option key={tech} value={tech}>
                  {tech}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#A09D97]">
        <p>
          Showing{" "}
          <span className="text-[#FAF8F5] font-semibold">
            {filteredProjects.length}
          </span>{" "}
          of {topLevelProjects.length} top-level works ({totalPublishedCount}{" "}
          published records including platform modules)
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1.5 text-[#D0FF35] hover:underline cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        )}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="p-12 rounded-2xl bg-[#111111] border border-white/10 text-center space-y-4">
          <p className="text-lg font-display font-semibold text-[#FAF8F5]">
            No projects match the active filter combination
          </p>
          <p className="text-sm text-[#A09D97] max-w-md mx-auto">
            Try clearing one or more filters or switching companies to browse all
            published engineering systems.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D0FF35] text-[#0C0C0C] text-xs font-mono uppercase tracking-[0.14em] font-semibold hover:bg-[#FAF8F5] transition-colors cursor-pointer"
          >
            Show All Projects
          </button>
        </div>
      ) : viewMode === "grid" ? (
        /* ASYMMETRIC EDITORIAL EXHIBITION GRID */
        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start"
        >
          {filteredProjects.map((project, idx) => {
            const groupedModules = modulesByPlatform[project.slug] ?? [];
            const isPlatform = groupedModules.length > 0;
            const slot = getEditorialSlotConfig(
              idx,
              filteredProjects.length,
              project
            );
            const theme = SURFACE_CLASSES[slot.surface];
            const indexLabel = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={project.id}
                data-flip-card
                className={`${slot.colSpanClass} min-w-0`}
              >
                <TiltCard
                  maxTilt={slot.isFlagshipSplit ? 2.5 : 4.5}
                  className="h-full"
                >
                  <article
                    className={`group relative flex flex-col rounded-3xl border overflow-hidden transition-colors duration-300 ${theme.wrapper}`}
                  >
                    {/* Subtle cursor/surface atmospheric accent */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `radial-gradient(circle at 75% 15%, ${theme.spotlight}, transparent 62%)`,
                      }}
                    />

                    {slot.isFlagshipSplit ? (
                      /* FLAGSHIP 12-COLUMN SPLIT EXHIBITION PANEL */
                      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-5 sm:p-7 lg:p-8 items-stretch">
                        <div
                          data-parallax-frame
                          className="lg:col-span-7 flex flex-col justify-center"
                        >
                          <AnimatedConceptualPreview
                            project={project}
                            surfaceTheme={slot.previewTheme}
                            variant="flagship"
                            highlightedModuleSlug={hoveredModuleSlug}
                            onHighlightModule={setHoveredModuleSlug}
                          />
                        </div>

                        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                          <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.14em] border ${theme.employerBadge}`}
                                >
                                  {project.employer}
                                </span>
                                {project.featured && (
                                  <span
                                    className={`px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.14em] border font-semibold ${theme.featuredBadge}`}
                                  >
                                    Flagship
                                  </span>
                                )}
                                <span
                                  className={`px-2.5 py-1 rounded-full text-[11px] font-mono border ${theme.categoryBadge}`}
                                >
                                  {project.category}
                                </span>
                              </div>
                              <span
                                className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${theme.indexNum}`}
                              >
                                {indexLabel}
                              </span>
                            </div>

                            <h2
                              className={`text-3xl sm:text-4xl font-display font-bold tracking-tight leading-[1.08] transition-colors ${theme.title}`}
                            >
                              {project.title}
                            </h2>

                            <p
                              className={`text-sm sm:text-base leading-relaxed ${theme.description}`}
                            >
                              {project.shortDescription}
                            </p>

                            {/* Verified Tech Chips */}
                            <div className="flex flex-wrap gap-1.5">
                              {project.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className={`px-2.5 py-1 rounded-md border text-[11px] font-mono ${theme.techChip}`}
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            {/* Interactive Grouped Platform Modules */}
                            {isPlatform && (
                              <div
                                className={`p-4 rounded-2xl border space-y-2.5 ${theme.moduleContainer}`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className={`inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] font-semibold ${theme.moduleHeading}`}
                                  >
                                    <Layers
                                      className="w-3.5 h-3.5"
                                      aria-hidden="true"
                                    />
                                    Grouped Platform Modules (
                                    {groupedModules.length})
                                  </span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {groupedModules.map((mod) => {
                                    const isHighlighted =
                                      hoveredModuleSlug === mod.slug;
                                    return (
                                      <Link
                                        key={mod.id}
                                        href={`/projects/${mod.slug}`}
                                        onMouseEnter={() =>
                                          setHoveredModuleSlug(mod.slug)
                                        }
                                        onMouseLeave={() =>
                                          setHoveredModuleSlug(null)
                                        }
                                        onFocus={() =>
                                          setHoveredModuleSlug(mod.slug)
                                        }
                                        onBlur={() =>
                                          setHoveredModuleSlug(null)
                                        }
                                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-mono transition-colors ${
                                          isHighlighted
                                            ? theme.moduleChipActive
                                            : theme.moduleChipDefault
                                        }`}
                                      >
                                        {mod.title}
                                        <ArrowUpRight className="w-3 h-3 opacity-70" />
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>

                          <div
                            className={`flex flex-wrap items-center justify-between gap-3 pt-4 border-t ${theme.footerBorder}`}
                          >
                            <MagneticButton strength={0.2}>
                              <Link
                                href={`/projects/${project.slug}`}
                                className={`group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-[0.14em] font-semibold transition-colors ${theme.primaryBtn}`}
                              >
                                View Case Study
                                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                              </Link>
                            </MagneticButton>

                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-mono transition-colors ${theme.secondaryBtn}`}
                              >
                                Live Site
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* ASYMMETRIC EDITORIAL EXHIBITION CARD */
                      <div className="relative z-10 flex flex-col justify-between h-full p-5 sm:p-6 gap-5">
                        <div className="space-y-4">
                          {/* Top Editorial Strip */}
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.14em] border ${theme.employerBadge}`}
                              >
                                {project.employer}
                              </span>
                              {project.featured && (
                                <span
                                  className={`px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.14em] border font-semibold ${theme.featuredBadge}`}
                                >
                                  Featured
                                </span>
                              )}
                              <span
                                className={`px-2.5 py-1 rounded-full text-[11px] font-mono border ${theme.categoryBadge}`}
                              >
                                {project.category}
                              </span>
                            </div>
                            <span
                              className={`font-display text-2xl sm:text-3xl font-bold tracking-tight shrink-0 ${theme.indexNum}`}
                            >
                              {indexLabel}
                            </span>
                          </div>

                          {/* Large Immersive Conceptual UI Frame */}
                          <div data-parallax-frame>
                            <AnimatedConceptualPreview
                              project={project}
                              surfaceTheme={slot.previewTheme}
                              variant="editorial"
                              highlightedModuleSlug={
                                isPlatform ? hoveredModuleSlug : null
                              }
                              onHighlightModule={
                                isPlatform ? setHoveredModuleSlug : undefined
                              }
                            />
                          </div>

                          {/* Title & Description */}
                          <div className="space-y-2.5 pt-1">
                            <h2
                              className={`text-2xl sm:text-3xl font-display font-bold tracking-tight transition-colors ${theme.title}`}
                            >
                              {project.title}
                            </h2>
                            <p
                              className={`text-sm leading-relaxed ${theme.description}`}
                            >
                              {project.shortDescription}
                            </p>
                          </div>

                          {/* Technologies */}
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className={`px-2.5 py-1 rounded-md border text-[11px] font-mono ${theme.techChip}`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* Grouped Modules fallback if filtered */}
                          {isPlatform && (
                            <div
                              className={`p-3.5 rounded-xl border space-y-2 ${theme.moduleContainer}`}
                            >
                              <span
                                className={`inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] ${theme.moduleHeading}`}
                              >
                                <Layers className="w-3.5 h-3.5" />
                                Grouped Modules ({groupedModules.length})
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {groupedModules.map((mod) => (
                                  <Link
                                    key={mod.id}
                                    href={`/projects/${mod.slug}`}
                                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[11px] font-mono transition-colors ${theme.moduleChipDefault}`}
                                  >
                                    {mod.title}
                                    <ArrowUpRight className="w-3 h-3" />
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Actions Footer */}
                        <div
                          className={`flex flex-wrap items-center justify-between gap-3 pt-4 border-t ${theme.footerBorder}`}
                        >
                          <MagneticButton strength={0.2}>
                            <Link
                              href={`/projects/${project.slug}`}
                              className={`group/btn inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-[0.14em] font-semibold transition-colors ${theme.primaryBtn}`}
                            >
                              View Case Study
                              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                            </Link>
                          </MagneticButton>

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono transition-colors ${theme.secondaryBtn}`}
                            >
                              Live Site
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </article>
                </TiltCard>
              </div>
            );
          })}
        </div>
      ) : (
        /* EDITORIAL LIST VIEW WITH CURSOR-FOLLOWING PREVIEW */
        <div
          ref={gridRef}
          onPointerMove={handleListPointerMove}
          onMouseLeave={() => setHoveredListProject(null)}
          className="relative divide-y divide-white/10 rounded-3xl border border-white/12 bg-[#0D0D0D] overflow-hidden"
        >
          {filteredProjects.map((project, idx) => {
            const groupedModules = modulesByPlatform[project.slug] ?? [];
            const isHovered = hoveredListProject?.id === project.id;
            const indexLabel = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={project.id}
                data-flip-card
                onMouseEnter={() => setHoveredListProject(project)}
                onFocus={() => setHoveredListProject(project)}
                className={`group relative px-5 sm:px-8 py-6 sm:py-7 transition-colors duration-300 ${
                  isHovered ? "bg-[#F4F4F0] text-[#0C0C0C]" : "bg-[#0D0D0D] text-[#FAF8F5]"
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  <div className="flex items-start gap-4 sm:gap-6 min-w-0">
                    <span
                      className={`font-display text-2xl sm:text-3xl font-bold tracking-tight shrink-0 transition-colors ${
                        isHovered ? "text-[#0C0C0C]/35" : "text-white/20"
                      }`}
                    >
                      {indexLabel}
                    </span>

                    <div className="space-y-2 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-[0.14em] border ${
                            isHovered
                              ? "bg-[#0C0C0C] text-[#D0FF35] border-[#0C0C0C]"
                              : "bg-white/5 text-[#D0FF35] border-[#D0FF35]/30"
                          }`}
                        >
                          {project.employer}
                        </span>
                        <span
                          className={`text-xs font-mono ${
                            isHovered ? "text-[#4A4945]" : "text-[#A09D97]"
                          }`}
                        >
                          {project.category}
                        </span>
                        {project.featured && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-[0.12em] bg-[#D0FF35] text-[#0C0C0C] font-semibold">
                            Featured
                          </span>
                        )}
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight">
                        {project.title}
                      </h2>

                      <p
                        className={`text-sm max-w-2xl leading-relaxed ${
                          isHovered ? "text-[#3E3D39]" : "text-[#A09D97]"
                        }`}
                      >
                        {project.shortDescription}
                      </p>

                      {groupedModules.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          <span
                            className={`text-[10px] font-mono uppercase tracking-[0.12em] mr-1 ${
                              isHovered ? "text-[#0C0C0C]" : "text-[#D0FF35]"
                            }`}
                          >
                            Modules:
                          </span>
                          {groupedModules.map((mod) => (
                            <Link
                              key={mod.id}
                              href={`/projects/${mod.slug}`}
                              className={`px-2 py-0.5 rounded border text-[10px] font-mono transition-colors ${
                                isHovered
                                  ? "bg-[#FAF8F5] text-[#0C0C0C] border-black/15 hover:bg-[#D0FF35]"
                                  : "bg-[#151515] text-[#FAF8F5] border-white/10 hover:border-[#D0FF35]/60"
                              }`}
                            >
                              {mod.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right meta & Case Study link */}
                  <div className="flex flex-wrap items-center gap-3 shrink-0 lg:justify-end">
                    <div className="flex flex-wrap gap-1.5 max-w-[260px] lg:justify-end">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className={`px-2 py-0.5 rounded border text-[10px] font-mono ${
                            isHovered
                              ? "bg-[#E6E5DE] text-[#0C0C0C] border-black/10"
                              : "bg-[#141414] text-[#C8C4BC] border-white/10"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-[0.14em] font-semibold transition-colors ${
                        isHovered
                          ? "bg-[#0C0C0C] text-[#D0FF35]"
                          : "bg-[#D0FF35] text-[#0C0C0C] hover:bg-[#FAF8F5]"
                      }`}
                    >
                      Case Study
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live website for ${project.title}`}
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors ${
                          isHovered
                            ? "bg-[#FAF8F5] text-[#0C0C0C] border-black/15"
                            : "bg-[#151515] text-[#FAF8F5] border-white/15 hover:border-[#D0FF35]"
                        }`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Cursor-following Floating Conceptual Preview (Desktop fine-pointer) */}
          {!shouldReduceMotion && (
            <div
              ref={floatingPreviewRef}
              aria-hidden="true"
              className={`hidden md:block fixed top-0 left-0 z-50 w-[360px] pointer-events-none transition-opacity duration-200 will-change-transform shadow-2xl rounded-2xl ${
                hoveredListProject ? "opacity-100" : "opacity-0"
              }`}
            >
              {hoveredListProject && (
                <AnimatedConceptualPreview
                  project={hoveredListProject}
                  surfaceTheme="dark"
                  variant="compact"
                  className="shadow-2xl border-[#D0FF35]/50"
                />
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
