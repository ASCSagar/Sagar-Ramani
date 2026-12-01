"use client";

import { useCallback, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  LayoutGrid,
  List,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { useAnimationSettings } from "@/components/providers/animation-provider";
import { ConceptualPreview } from "@/components/shared/conceptual-preview";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MOTION_EASES, MOTION_VARIANTS } from "@/config/motion";
import { projectKindLabels, type ProjectEntry } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectsCatalogProps {
  topLevelProjects: ProjectEntry[];
  modulesByPlatform: Record<string, ProjectEntry[]>;
  totalPublishedCount: number;
}

type ViewMode = "grid" | "list";

export function ProjectsCatalog({
  topLevelProjects,
  modulesByPlatform,
  totalPublishedCount,
}: ProjectsCatalogProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { shouldReduceMotion } = useAnimationSettings();

  const searchQuery = searchParams.get("q") ?? "";
  const companyFilter = searchParams.get("company") ?? "all";
  const categoryFilter = searchParams.get("category") ?? "all";
  const industryFilter = searchParams.get("industry") ?? "all";
  const techFilter = searchParams.get("tech") ?? "all";
  const featuredOnly = searchParams.get("featured") === "true";
  const viewMode: ViewMode = searchParams.get("view") === "list" ? "list" : "grid";

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (!value || value === "all" || value === "false") {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      }
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const companies = useMemo(
    () => Array.from(new Set(topLevelProjects.map((p) => p.employer))),
    [topLevelProjects]
  );

  const categories = useMemo(
    () => Array.from(new Set(topLevelProjects.map((p) => p.category))).sort(),
    [topLevelProjects]
  );

  const industries = useMemo(
    () =>
      Array.from(
        new Set(topLevelProjects.map((p) => p.industry).filter((i): i is string => Boolean(i)))
      ).sort(),
    [topLevelProjects]
  );

  const technologies = useMemo(() => {
    const techSet = new Set<string>();
    for (const project of topLevelProjects) {
      for (const tech of project.technologies) {
        techSet.add(tech);
      }
      const modules = modulesByPlatform[project.slug] ?? [];
      for (const mod of modules) {
        for (const tech of mod.technologies) {
          techSet.add(tech);
        }
      }
    }
    return Array.from(techSet).sort();
  }, [topLevelProjects, modulesByPlatform]);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return topLevelProjects.filter((project) => {
      const childModules = modulesByPlatform[project.slug] ?? [];

      if (companyFilter !== "all" && project.employer !== companyFilter) {
        return false;
      }
      if (categoryFilter !== "all" && project.category !== categoryFilter) {
        return false;
      }
      if (industryFilter !== "all" && project.industry !== industryFilter) {
        return false;
      }
      if (featuredOnly && !project.featured) {
        return false;
      }
      if (techFilter !== "all") {
        const hasTech =
          project.technologies.includes(techFilter) ||
          childModules.some((mod) => mod.technologies.includes(techFilter));
        if (!hasTech) {
          return false;
        }
      }
      if (normalizedQuery.length > 0) {
        const searchableText = [
          project.title,
          project.shortDescription,
          project.employer,
          project.category,
          project.industry ?? "",
          ...project.technologies,
          ...childModules.flatMap((mod) => [mod.title, mod.shortDescription, ...mod.technologies]),
        ]
          .join(" ")
          .toLowerCase();

        if (!searchableText.includes(normalizedQuery)) {
          return false;
        }
      }

      return true;
    });
  }, [
    topLevelProjects,
    modulesByPlatform,
    searchQuery,
    companyFilter,
    categoryFilter,
    industryFilter,
    techFilter,
    featuredOnly,
  ]);

  const hasActiveFilters =
    searchQuery.length > 0 ||
    companyFilter !== "all" ||
    categoryFilter !== "all" ||
    industryFilter !== "all" ||
    techFilter !== "all" ||
    featuredOnly;

  const clearAllFilters = () => {
    updateParams({
      q: null,
      company: null,
      category: null,
      industry: null,
      tech: null,
      featured: null,
    });
  };

  return (
    <div className="space-y-10">
      {/* Filter & Search Toolbar */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-white/40"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(event) =>
                updateParams({ q: event.target.value ? event.target.value : null })
              }
              placeholder="Search projects, modules, technologies, or industries..."
              aria-label="Search projects"
              className="h-11 rounded-full border-white/15 bg-black/40 pl-10 text-sm text-white placeholder:text-white/40 focus-visible:border-[#D0FF35]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              aria-pressed={featuredOnly}
              onClick={() => updateParams({ featured: featuredOnly ? null : "true" })}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer active:scale-95",
                featuredOnly
                  ? "border-[#D0FF35] bg-[#D0FF35] text-[#0C0C0C]"
                  : "border-white/15 bg-white/5 text-white/75 hover:border-white/30 hover:text-white"
              )}
            >
              <Sparkles className="size-3.5" aria-hidden="true" />
              <span>Featured Only</span>
            </button>

            <div
              className="inline-flex items-center rounded-full border border-white/15 bg-black/50 p-1"
              role="group"
              aria-label="Catalog layout view"
            >
              <button
                type="button"
                aria-pressed={viewMode === "grid"}
                aria-label="Grid view"
                onClick={() => updateParams({ view: null })}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs uppercase transition-all cursor-pointer",
                  viewMode === "grid"
                    ? "bg-white/15 text-white font-semibold"
                    : "text-white/50 hover:text-white"
                )}
              >
                <LayoutGrid className="size-3.5" aria-hidden="true" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "list"}
                aria-label="List view"
                onClick={() => updateParams({ view: "list" })}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs uppercase transition-all cursor-pointer",
                  viewMode === "list"
                    ? "bg-white/15 text-white font-semibold"
                    : "text-white/50 hover:text-white"
                )}
              >
                <List className="size-3.5" aria-hidden="true" />
                <span>List</span>
              </button>
            </div>
          </div>
        </div>

        {/* Facet Filters */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Select
            value={companyFilter}
            onValueChange={(value) => updateParams({ company: value === "all" ? null : value })}
          >
            <SelectTrigger
              aria-label="Filter by company"
              className="h-10 w-full rounded-xl border-white/15 bg-black/40 text-xs font-mono text-white/80"
            >
              <SelectValue>
                {companyFilter === "all" ? "All Companies" : companyFilter}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="border-white/15 bg-[#121212] text-white">
              <SelectItem value="all">All Companies</SelectItem>
              {companies.map((company) => (
                <SelectItem key={company} value={company}>
                  {company}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={categoryFilter}
            onValueChange={(value) => updateParams({ category: value === "all" ? null : value })}
          >
            <SelectTrigger
              aria-label="Filter by category"
              className="h-10 w-full rounded-xl border-white/15 bg-black/40 text-xs font-mono text-white/80"
            >
              <SelectValue>
                {categoryFilter === "all" ? "All Categories" : categoryFilter}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="border-white/15 bg-[#121212] text-white">
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={industryFilter}
            onValueChange={(value) => updateParams({ industry: value === "all" ? null : value })}
          >
            <SelectTrigger
              aria-label="Filter by industry"
              className="h-10 w-full rounded-xl border-white/15 bg-black/40 text-xs font-mono text-white/80"
            >
              <SelectValue>
                {industryFilter === "all" ? "All Industries" : industryFilter}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="border-white/15 bg-[#121212] text-white">
              <SelectItem value="all">All Industries</SelectItem>
              {industries.map((industry) => (
                <SelectItem key={industry} value={industry}>
                  {industry}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={techFilter}
            onValueChange={(value) => updateParams({ tech: value === "all" ? null : value })}
          >
            <SelectTrigger
              aria-label="Filter by technology"
              className="h-10 w-full rounded-xl border-white/15 bg-black/40 text-xs font-mono text-white/80"
            >
              <SelectValue>
                {techFilter === "all" ? "All Technologies" : techFilter}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="border-white/15 bg-[#121212] text-white">
              <SelectItem value="all">All Technologies</SelectItem>
              {technologies.map((tech) => (
                <SelectItem key={tech} value={tech}>
                  {tech}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 font-mono text-xs text-white/50">
          <motion.p
            key={`${filteredProjects.length}-${viewMode}`}
            initial={shouldReduceMotion ? false : { opacity: 0.65, y: -2 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            aria-live="polite"
          >
            Showing <span className="text-[#D0FF35] font-semibold">{filteredProjects.length}</span> of{" "}
            {topLevelProjects.length} top-level entries ({totalPublishedCount} total published records
            including grouped modules)
          </motion.p>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 font-mono text-xs text-white/80 hover:border-[#D0FF35] hover:text-[#D0FF35] transition-colors cursor-pointer"
            >
              <X className="size-3.5" aria-hidden="true" />
              <span>Clear all filters</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Empty State or Animated Catalog */}
      <AnimatePresence mode="wait">
        {filteredProjects.length === 0 ? (
          <motion.div
            key="empty-state"
            initial={shouldReduceMotion ? false : MOTION_VARIANTS.filterItem.initial}
            animate={MOTION_VARIANTS.filterItem.animate}
            exit={shouldReduceMotion ? undefined : MOTION_VARIANTS.filterItem.exit}
            className="rounded-2xl border border-white/10 bg-white/[0.02] py-16 px-6 text-center space-y-4"
          >
            <p className="font-heading text-xl font-bold text-white">
              No projects match your current filters
            </p>
            <p className="mx-auto max-w-md font-body text-sm text-white/60">
              Try clearing your search keyword or resetting one of the company, category, industry, or technology filters.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-2.5 font-mono text-xs font-semibold text-white hover:bg-[#D0FF35] hover:text-[#0C0C0C] hover:border-[#D0FF35] transition-all cursor-pointer"
            >
              Clear All Filters
            </button>
          </motion.div>
        ) : (
          <motion.div
            key={`catalog-${viewMode}`}
            layout={!shouldReduceMotion}
            className={cn(
              viewMode === "grid"
                ? "grid grid-cols-1 gap-8 md:grid-cols-2"
                : "flex flex-col gap-6"
            )}
          >
            {filteredProjects.map((project, index) => {
              const modules = modulesByPlatform[project.slug] ?? [];

              return (
                <motion.div
                  key={project.slug}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? false : MOTION_VARIANTS.filterItem.initial}
                  animate={MOTION_VARIANTS.filterItem.animate}
                  transition={{ duration: 0.25, ease: MOTION_EASES.framer.out }}
                  className="h-full"
                >
                  <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] hover:border-[#D0FF35]/40 transition-all duration-300">
                    <div className={cn("flex flex-1 flex-col", viewMode === "list" && "md:flex-row")}>
                      {viewMode === "grid" ? <ConceptualPreview project={project} compact /> : null}

                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 space-y-6">
                        <div className="space-y-4">
                          {/* Metadata Tags Row */}
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-xs font-bold text-[#D0FF35]">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span className="font-mono text-xs text-white/60">
                                {project.employer}
                              </span>
                              <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-white/70 uppercase">
                                {projectKindLabels[project.kind]}
                              </span>
                              {project.featured ? (
                                <span className="rounded-full border border-[#D0FF35]/35 bg-[#D0FF35]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#D0FF35] uppercase">
                                  Featured
                                </span>
                              ) : null}
                            </div>

                            <span className="font-mono text-[10px] tracking-wider text-white/40 uppercase">
                              {project.caseStudyStatus === "overview"
                                ? "Overview Ready"
                                : "Details Pending"}
                            </span>
                          </div>

                          {/* Title & Short Description */}
                          <div>
                            <Link
                              href={`/projects/${project.slug}`}
                              className="block group-hover:text-[#D0FF35] transition-colors"
                            >
                              <h2 className="font-heading text-xl sm:text-2xl font-bold text-white group-hover:text-[#D0FF35] transition-colors tracking-tight">
                                {project.title}
                              </h2>
                            </Link>
                            <p className="mt-2 font-body text-sm text-white/70 leading-relaxed">
                              {project.shortDescription}
                            </p>
                          </div>

                          {/* Technology Stack */}
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-white/75"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* Grouped Application Modules (if Platform) */}
                          {modules.length > 0 ? (
                            <div className="space-y-2.5 rounded-xl border border-white/10 bg-black/40 p-4">
                              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#D0FF35] uppercase tracking-wider">
                                <Layers className="size-3.5" aria-hidden="true" />
                                Grouped Modules ({modules.length})
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {modules.map((mod) => (
                                  <Link
                                    key={mod.slug}
                                    href={`/projects/${mod.slug}`}
                                    className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/75 transition-colors hover:border-[#D0FF35] hover:text-[#D0FF35]"
                                  >
                                    {mod.title}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ) : null}
                        </div>

                        {/* Actions Footer */}
                        <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                          <Link
                            href={`/projects/${project.slug}`}
                            data-cursor="project"
                            data-cursor-label="Inspect"
                            className="group/link inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#D0FF35] uppercase tracking-wider hover:text-white transition-colors"
                          >
                            <span>View Case Study</span>
                            <ArrowRight
                              className="size-3.5 transition-transform group-hover/link:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>

                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-xs text-white/60 hover:text-white transition-colors"
                            >
                              <span>Live Site</span>
                              <ArrowUpRight className="size-3.5" aria-hidden="true" />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
