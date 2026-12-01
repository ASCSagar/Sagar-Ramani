"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  GitBranch,
  Layers,
  Search,
  Sparkles,
  X,
} from "lucide-react";

import { useAnimationSettings } from "@/components/providers/animation-provider";
import {
  resolveRelatedSkills,
  type SkillProjectReference,
} from "@/components/skills/skill-relations";
import { Input } from "@/components/ui/input";
import { MOTION_EASES } from "@/config/motion";
import {
  skillProficiencyLabels,
  skillsData,
  type SkillProficiency,
} from "@/data/skills";
import { cn } from "@/lib/utils";

interface SkillsMatrixProps {
  projectReferencesBySkill?: Record<string, SkillProjectReference[]>;
}

const PROFICIENCY_FILTERS: Array<{
  value: "all" | SkillProficiency;
  label: string;
}> = [
  { value: "all", label: "All Capabilities" },
  { value: "hands-on", label: skillProficiencyLabels["hands-on"] },
  {
    value: "working-knowledge",
    label: skillProficiencyLabels["working-knowledge"],
  },
  { value: "learning", label: skillProficiencyLabels.learning },
];

const PROFICIENCY_BADGE_DARK: Record<SkillProficiency, string> = {
  "hands-on": "bg-[#D0FF35] text-[#0C0C0C] border-[#D0FF35]",
  "working-knowledge": "bg-white/10 text-[#FAF8F5] border-white/25",
  learning: "bg-transparent text-white/75 border-dashed border-white/30",
};

const NODE_COORDS: Array<{ x: number; y: number }> = [
  { x: 52, y: 26 },
  { x: 248, y: 26 },
  { x: 46, y: 102 },
  { x: 254, y: 102 },
  { x: 150, y: 118 },
];

export function SkillsMatrix({
  projectReferencesBySkill = {},
}: SkillsMatrixProps) {
  const { shouldReduceMotion } = useAnimationSettings();
  const [query, setQuery] = useState("");
  const [proficiencyFilter, setProficiencyFilter] = useState<
    "all" | SkillProficiency
  >("all");
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    skillsData.map((c) => c.id)
  );
  const [selectedSkillName, setSelectedSkillName] =
    useState<string>("TypeScript");
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    skillsData[0]?.id ?? "programming-languages"
  );
  const [graphInView, setGraphInView] = useState(true);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const graphRef = useRef<HTMLDivElement>(null);

  const filteredCategories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return skillsData
      .map((category) => {
        const matchingItems = category.items.filter((item) => {
          const matchesProficiency =
            proficiencyFilter === "all" ||
            item.proficiency === proficiencyFilter;
          const matchesQuery =
            normalizedQuery.length === 0 ||
            item.name.toLowerCase().includes(normalizedQuery) ||
            category.title.toLowerCase().includes(normalizedQuery);
          return matchesProficiency && matchesQuery;
        });

        return {
          ...category,
          items: matchingItems,
        };
      })
      .filter((category) => category.items.length > 0);
  }, [query, proficiencyFilter]);

  const totalVisibleSkills = filteredCategories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  const visibleSkillMetaMap = useMemo(() => {
    const map = new Map<
      string,
      { proficiency: SkillProficiency; categoryId: string; categoryTitle: string }
    >();
    for (const cat of filteredCategories) {
      for (const item of cat.items) {
        map.set(item.name, {
          proficiency: item.proficiency,
          categoryId: cat.id,
          categoryTitle: cat.title,
        });
      }
    }
    return map;
  }, [filteredCategories]);

  const allVerifiedSkillNames = useMemo(
    () => new Set(skillsData.flatMap((c) => c.skills)),
    []
  );

  const skillToCategoryMap = useMemo(() => {
    const map = new Map<
      string,
      { proficiency: SkillProficiency; categoryId: string; categoryTitle: string }
    >();
    for (const cat of skillsData) {
      for (const item of cat.items) {
        map.set(item.name, {
          proficiency: item.proficiency,
          categoryId: cat.id,
          categoryTitle: cat.title,
        });
      }
    }
    return map;
  }, []);

  const effectiveSelectedSkill = useMemo(() => {
    if (visibleSkillMetaMap.has(selectedSkillName)) {
      return selectedSkillName;
    }
    return (
      filteredCategories[0]?.items[0]?.name ??
      (skillsData[0]?.items[0]?.name || "TypeScript")
    );
  }, [visibleSkillMetaMap, selectedSkillName, filteredCategories]);

  const effectiveSkillMeta =
    skillToCategoryMap.get(effectiveSelectedSkill) ?? null;

  const connectedSkillNames = useMemo(
    () => resolveRelatedSkills(effectiveSelectedSkill, allVerifiedSkillNames),
    [effectiveSelectedSkill, allVerifiedSkillNames]
  );

  const connectedSkillSet = useMemo(
    () => new Set(connectedSkillNames),
    [connectedSkillNames]
  );

  const matchingProjects =
    projectReferencesBySkill[effectiveSelectedSkill] ?? [];

  useEffect(() => {
    const el = graphRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setGraphInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (filteredCategories.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const topEntry = visible[0];
        if (topEntry) {
          const id = topEntry.target.getAttribute("data-category-id");
          if (id) setActiveCategoryId(id);
        }
      },
      {
        rootMargin: "-18% 0px -62% 0px",
        threshold: 0.05,
      }
    );

    for (const cat of filteredCategories) {
      const node = sectionRefs.current[cat.id];
      if (node) observer.observe(node);
    }

    return () => observer.disconnect();
  }, [filteredCategories]);

  const isCategoryExpanded = (id: string) => {
    if (query.trim().length > 0 || proficiencyFilter !== "all") {
      return true;
    }
    return expandedIds.includes(id);
  };

  const toggleCategory = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectCategoryFromIndex = (id: string) => {
    setActiveCategoryId(id);
    if (!expandedIds.includes(id)) {
      setExpandedIds((prev) => [...prev, id]);
    }
    const target = sectionRefs.current[id];
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const handleSelectTechnology = (skillName: string) => {
    setSelectedSkillName(skillName);
    const meta = skillToCategoryMap.get(skillName);
    if (meta && !expandedIds.includes(meta.categoryId)) {
      setExpandedIds((prev) => [...prev, meta.categoryId]);
    }
  };

  const resetFilters = () => {
    setQuery("");
    setProficiencyFilter("all");
  };

  const allExpanded = expandedIds.length >= filteredCategories.length;

  const renderTechnologyInspector = (compact = false) => (
    <div
      ref={compact ? undefined : graphRef}
      className="rounded-2xl bg-[#111111] text-[#FAF8F5] border border-white/12 p-4 sm:p-5 space-y-3.5 shadow-lg"
    >
      {/* Inspector Header */}
      <div className="flex items-start justify-between gap-2.5 border-b border-white/10 pb-3">
        <div className="space-y-0.5 min-w-0">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D0FF35]">
            <GitBranch className="w-3 h-3" aria-hidden="true" />
            <span>Selected Node</span>
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white truncate">
            {effectiveSelectedSkill}
          </h3>
          {effectiveSkillMeta && (
            <p className="font-mono text-[10px] text-white/50 truncate">
              {effectiveSkillMeta.categoryTitle}
            </p>
          )}
        </div>

        {effectiveSkillMeta && (
          <span
            className={cn(
              "shrink-0 px-2 py-0.5 rounded-full border font-mono text-[9px] font-semibold uppercase tracking-wider",
              PROFICIENCY_BADGE_DARK[effectiveSkillMeta.proficiency]
            )}
          >
            {effectiveSkillMeta.proficiency === "hands-on"
              ? "Hands-on"
              : effectiveSkillMeta.proficiency === "working-knowledge"
              ? "Working"
              : "Learning"}
          </span>
        )}
      </div>

      {/* Compact SVG Relationship Constellation */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] text-white/45">
          <span>Connections</span>
          <span className="text-[#D0FF35]">
            {connectedSkillNames.length} Related
          </span>
        </div>

        <div className="rounded-xl bg-[#0A0A0A] border border-white/8 p-2">
          <svg
            viewBox="0 0 300 134"
            className="w-full h-24 sm:h-28"
            aria-label={`Technology relationship diagram for ${effectiveSelectedSkill}`}
          >
            {connectedSkillNames.slice(0, 5).map((relName, idx) => {
              const target = NODE_COORDS[idx] ?? NODE_COORDS[0];
              return (
                <g key={relName}>
                  <line
                    x1="150"
                    y1="62"
                    x2={target.x}
                    y2={target.y}
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1.2"
                  />
                  <motion.line
                    x1="150"
                    y1="62"
                    x2={target.x}
                    y2={target.y}
                    stroke="#D0FF35"
                    strokeWidth="1.5"
                    strokeDasharray="4 8"
                    animate={
                      !shouldReduceMotion && graphInView
                        ? { strokeDashoffset: [24, 0] }
                        : { strokeDashoffset: 0 }
                    }
                    transition={
                      !shouldReduceMotion && graphInView
                        ? {
                            repeat: Infinity,
                            duration: 1.8,
                            ease: "linear",
                            delay: idx * 0.12,
                          }
                        : undefined
                    }
                  />
                </g>
              );
            })}

            {connectedSkillNames.slice(0, 5).map((relName, idx) => {
              const pos = NODE_COORDS[idx] ?? NODE_COORDS[0];
              const label =
                relName.length > 15 ? `${relName.slice(0, 13)}…` : relName;
              return (
                <g
                  key={relName}
                  onClick={() => handleSelectTechnology(relName)}
                  className="cursor-pointer"
                >
                  <rect
                    x={pos.x - 42}
                    y={pos.y - 11}
                    width="84"
                    height="22"
                    rx="11"
                    fill="#181818"
                    stroke="rgba(208,255,53,0.45)"
                    strokeWidth="1"
                  />
                  <text
                    x={pos.x}
                    y={pos.y + 3}
                    textAnchor="middle"
                    fill="#FAF8F5"
                    fontSize="8"
                    fontFamily="monospace"
                  >
                    {label}
                  </text>
                </g>
              );
            })}

            <g>
              <rect
                x="96"
                y="48"
                width="108"
                height="28"
                rx="14"
                fill="#D0FF35"
              />
              <text
                x="150"
                y="65"
                textAnchor="middle"
                fill="#0C0C0C"
                fontSize="9.5"
                fontFamily="monospace"
                fontWeight="700"
              >
                {effectiveSelectedSkill.length > 14
                  ? `${effectiveSelectedSkill.slice(0, 12)}…`
                  : effectiveSelectedSkill}
              </text>
            </g>
          </svg>
        </div>

        {/* Clickable Related Pills */}
        {connectedSkillNames.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {connectedSkillNames.slice(0, 4).map((relName) => (
              <button
                key={relName}
                type="button"
                onClick={() => handleSelectTechnology(relName)}
                className="px-2 py-0.5 rounded-full bg-white/6 border border-white/12 font-mono text-[10px] text-white/85 hover:border-[#D0FF35] hover:text-[#D0FF35] transition-colors cursor-pointer"
              >
                ↔ {relName}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Verified Production Project References */}
      <div className="space-y-2 pt-2 border-t border-white/10">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] text-white/45">
          <span>Project Usage</span>
          <span className="text-white/75">
            {matchingProjects.length}{" "}
            {matchingProjects.length === 1 ? "System" : "Systems"}
          </span>
        </div>

        {matchingProjects.length > 0 ? (
          <div className="space-y-1.5">
            {matchingProjects.slice(0, 2).map((proj) => (
              <Link
                key={proj.slug}
                href={`/projects/${proj.slug}`}
                className="group flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#D0FF35]/70 hover:bg-[#171C0D] transition-all"
              >
                <div className="min-w-0">
                  <p className="font-heading text-xs font-bold text-white group-hover:text-[#D0FF35] truncate transition-colors">
                    {proj.title}
                  </p>
                  <p className="font-mono text-[9px] text-white/50 truncate">
                    {proj.employer}
                  </p>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-white/45 group-hover:text-[#D0FF35] shrink-0" />
              </Link>
            ))}
            {matchingProjects.length > 2 && (
              <Link
                href={`/projects?tech=${encodeURIComponent(
                  effectiveSelectedSkill
                )}`}
                className="inline-flex items-center gap-1 font-mono text-[10px] text-[#D0FF35] hover:underline pt-0.5"
              >
                View all {matchingProjects.length} systems →
              </Link>
            )}
          </div>
        ) : (
          <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/8 flex items-center justify-between gap-2">
            <p className="font-body text-[11px] text-white/65 leading-snug">
              {effectiveSkillMeta?.proficiency === "learning"
                ? "Actively studied alongside production stacks."
                : "Core daily delivery & engineering workflow skill."}
            </p>
            <Link
              href="/projects"
              className="shrink-0 font-mono text-[10px] text-[#D0FF35] hover:underline"
            >
              Systems →
            </Link>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Dark Obsidian Search & Proficiency Filter Chrome matching Portfolio Theme */}
      <div className="rounded-3xl bg-[#111111] border border-white/12 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="relative w-full xl:max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-white/45"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search any technology or domain..."
              aria-label="Filter skills or categories"
              className="h-11 rounded-full border-white/15 bg-[#0C0C0C] pl-10 pr-10 text-sm text-[#FAF8F5] placeholder:text-white/40 focus-visible:border-[#D0FF35]"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/45 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter by experience level"
          >
            {PROFICIENCY_FILTERS.map((filter) => {
              const active = proficiencyFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setProficiencyFilter(filter.value)}
                  className={cn(
                    "rounded-full border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer active:scale-95",
                    active
                      ? "border-[#D0FF35] bg-[#D0FF35] text-[#0C0C0C]"
                      : "border-white/15 bg-[#0C0C0C] text-white/75 hover:border-[#D0FF35]/60 hover:text-white"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs text-white/55">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono uppercase tracking-wider text-white/40">
              Legend:
            </span>
            <span className="inline-flex items-center rounded-full bg-[#D0FF35] px-3 py-1 font-mono text-[11px] font-bold text-[#0C0C0C]">
              {skillProficiencyLabels["hands-on"]}
            </span>
            <span className="inline-flex items-center rounded-full border border-black/20 bg-[#F4F4F0] px-3 py-1 font-mono text-[11px] font-medium text-[#0C0C0C]">
              {skillProficiencyLabels["working-knowledge"]}
            </span>
            <span className="inline-flex items-center rounded-full border border-dashed border-white/35 bg-transparent px-3 py-1 font-mono text-[11px] text-white/80">
              {skillProficiencyLabels.learning}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono">
            <span aria-live="polite">
              Showing{" "}
              <span className="font-bold text-[#D0FF35]">
                {totalVisibleSkills}
              </span>{" "}
              skills across {filteredCategories.length} categories
            </span>

            {query.length === 0 && proficiencyFilter === "all" && (
              <button
                type="button"
                onClick={() =>
                  setExpandedIds(
                    allExpanded ? [] : filteredCategories.map((c) => c.id)
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0C0C0C] px-3 py-1 text-[11px] font-semibold text-white hover:border-[#D0FF35] hover:text-[#D0FF35] transition-colors cursor-pointer"
              >
                <Layers className="size-3" />
                <span>{allExpanded ? "Collapse All" : "Expand All"}</span>
              </button>
            )}

            {(query.length > 0 || proficiencyFilter !== "all") && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full border border-[#D0FF35] bg-[#D0FF35] px-3 py-1 text-[#0C0C0C] font-semibold cursor-pointer"
              >
                <X className="size-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredCategories.length === 0 ? (
        <div className="rounded-3xl border border-white/12 bg-[#111111] py-16 px-6 text-center space-y-4">
          <p className="font-display text-2xl font-bold text-white">
            No matching capabilities found
          </p>
          <p className="font-body text-sm text-white/65 max-w-md mx-auto">
            Adjust your search keyword or proficiency filter to inspect all 9
            engineering domains and technology connections.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 rounded-full bg-[#D0FF35] text-[#0C0C0C] px-6 py-2.5 font-mono text-xs font-semibold hover:bg-white transition-colors cursor-pointer"
          >
            Show All Capabilities
          </button>
        </div>
      ) : (
        /* TWO-COLUMN EXPLORER: VIEWPORT-FIT STICKY SIDEBAR (LEFT) + WARM PAPER ACCORDIONS (RIGHT) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* PROPERLY PINNED VIEWPORT-SAFE STICKY SIDEBAR */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto space-y-4 pr-0.5">
            {/* Compact 2-Column Domain Quick Index (Fits cleanly above inspector) */}
            <div className="hidden lg:block rounded-2xl bg-[#111111] border border-white/12 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between px-1 pb-2 border-b border-white/10">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 font-semibold">
                  Domain Index
                </span>
                <span className="font-mono text-[10px] text-[#D0FF35] font-bold">
                  {filteredCategories.length} Domains
                </span>
              </div>

              <nav
                aria-label="Engineering domain index"
                className="grid grid-cols-2 gap-1.5"
              >
                {filteredCategories.map((cat, idx) => {
                  const isActive = activeCategoryId === cat.id;
                  const shortLabel = cat.title
                    .replace(" Development", "")
                    .replace(" and Integrations", " & APIs")
                    .replace("AI-Assisted ", "AI ")
                    .replace("Programming ", "");

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleSelectCategoryFromIndex(cat.id)}
                      title={cat.title}
                      className={cn(
                        "relative text-left flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg font-mono text-[11px] transition-colors cursor-pointer border",
                        isActive
                          ? "bg-[#D0FF35] text-[#0C0C0C] border-[#D0FF35] font-bold"
                          : "bg-[#0C0C0C] text-white/75 border-white/8 hover:border-white/25 hover:text-white",
                        filteredCategories.length % 2 === 1 &&
                          idx === filteredCategories.length - 1
                          ? "col-span-2"
                          : ""
                      )}
                    >
                      <span className="flex items-center gap-1.5 min-w-0">
                        <span
                          className={cn(
                            "text-[9px]",
                            isActive ? "text-[#0C0C0C]/70" : "text-white/40"
                          )}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="truncate">{shortLabel}</span>
                      </span>
                      <span
                        className={cn(
                          "shrink-0 px-1 rounded text-[9px]",
                          isActive
                            ? "bg-[#0C0C0C] text-[#D0FF35]"
                            : "bg-white/8 text-white/55"
                        )}
                      >
                        {cat.items.length}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Sticky Selected Technology Inspector */}
            <div className="hidden lg:block">
              {renderTechnologyInspector(false)}
            </div>
          </aside>

          {/* WARM OFF-WHITE EDITORIAL ACCORDION EXPLORER SHEET (RIGHT) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Mobile/Tablet Interactive Inspector */}
            <div className="lg:hidden">{renderTechnologyInspector(true)}</div>

            <div className="rounded-3xl bg-[#F4F4F0] text-[#0C0C0C] border border-white/15 p-4 sm:p-7 shadow-xl">
              <div className="divide-y divide-black/15">
                {filteredCategories.map((category, idx) => {
                  const open = isCategoryExpanded(category.id);
                  const isScrollActive = activeCategoryId === category.id;
                  const containsSelected = category.items.some(
                    (i) => i.name === effectiveSelectedSkill
                  );

                  return (
                    <section
                      key={category.id}
                      id={`skill-cat-${category.id}`}
                      data-category-id={category.id}
                      ref={(el) => {
                        sectionRefs.current[category.id] = el;
                      }}
                      className={cn(
                        "scroll-mt-24 transition-colors duration-300 first:pt-1 last:pb-1 rounded-2xl",
                        isScrollActive || containsSelected
                          ? "bg-[#FAF8F5]/90"
                          : "bg-transparent"
                      )}
                    >
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`skill-panel-${category.id}`}
                        onClick={() => toggleCategory(category.id)}
                        className="w-full text-left py-5 px-3 sm:px-5 flex items-start justify-between gap-4 cursor-pointer group"
                      >
                        <div className="flex items-start gap-4 sm:gap-5 min-w-0">
                          <span
                            className={cn(
                              "font-display text-2xl sm:text-3xl font-bold tracking-tight shrink-0 transition-colors",
                              containsSelected || isScrollActive
                                ? "text-[#0C0C0C]"
                                : "text-black/25 group-hover:text-black/60"
                            )}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>

                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0C0C0C]">
                                {category.title}
                              </h2>
                              {containsSelected && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#D0FF35] text-[#0C0C0C] font-mono text-[10px] font-bold uppercase tracking-wider">
                                  <Sparkles className="w-2.5 h-2.5" />
                                  Active Node
                                </span>
                              )}
                            </div>
                            <p className="font-body text-sm text-[#4A4842] leading-relaxed max-w-2xl">
                              {category.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 pt-1">
                          <span className="hidden sm:inline-block px-2.5 py-1 rounded-full border border-black/15 bg-[#EAEAE3] font-mono text-[11px] font-semibold text-[#0C0C0C]">
                            {category.items.length} skills
                          </span>
                          <span
                            className={cn(
                              "w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300",
                              open
                                ? "bg-[#0C0C0C] text-[#D0FF35] border-[#0C0C0C]"
                                : "bg-[#FAF8F5] text-[#0C0C0C] border-black/20 group-hover:border-[#0C0C0C]"
                            )}
                          >
                            <ChevronDown
                              className={cn(
                                "w-4 h-4 transition-transform duration-300",
                                open ? "rotate-180" : "rotate-0"
                              )}
                            />
                          </span>
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            id={`skill-panel-${category.id}`}
                            initial={shouldReduceMotion ? false : { height: 0 }}
                            animate={{ height: "auto" }}
                            exit={
                              shouldReduceMotion ? undefined : { height: 0 }
                            }
                            transition={{
                              duration: 0.28,
                              ease: MOTION_EASES.framer.out,
                            }}
                            className="overflow-hidden"
                          >
                            <div className="px-3 sm:px-5 pb-6 pl-11 sm:pl-16">
                              <div className="flex flex-wrap gap-2">
                                {category.items.map((item) => {
                                  const isSelected =
                                    item.name === effectiveSelectedSkill;
                                  const isConnected = connectedSkillSet.has(
                                    item.name
                                  );
                                  const refCount = (
                                    projectReferencesBySkill[item.name] ?? []
                                  ).length;

                                  return (
                                    <button
                                      key={item.name}
                                      type="button"
                                      onClick={() =>
                                        handleSelectTechnology(item.name)
                                      }
                                      aria-pressed={isSelected}
                                      title={`${item.name} — ${skillProficiencyLabels[item.proficiency]}`}
                                      className={cn(
                                        "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs sm:text-[13px] transition-all duration-200 cursor-pointer",
                                        isSelected
                                          ? "bg-[#D0FF35] text-[#0C0C0C] border-[#0C0C0C] font-bold shadow-sm -translate-y-0.5"
                                          : isConnected
                                          ? "bg-[#E9F5B8] text-[#0C0C0C] border-[#0C0C0C] font-semibold ring-2 ring-[#D0FF35]"
                                          : item.proficiency === "hands-on"
                                          ? "bg-[#0C0C0C] text-[#FAF8F5] border-[#0C0C0C] hover:bg-[#1E1E1E] hover:-translate-y-0.5"
                                          : item.proficiency ===
                                            "working-knowledge"
                                          ? "bg-[#FAF8F5] text-[#0C0C0C] border-black/25 hover:border-[#0C0C0C] hover:-translate-y-0.5"
                                          : "bg-transparent text-[#3D3B36] border-dashed border-black/35 hover:border-[#0C0C0C] hover:text-[#0C0C0C]"
                                      )}
                                    >
                                      <span>{item.name}</span>

                                      {item.proficiency !== "hands-on" && (
                                        <span
                                          className={cn(
                                            "text-[10px]",
                                            isSelected || isConnected
                                              ? "text-[#0C0C0C]/75"
                                              : "opacity-65"
                                          )}
                                        >
                                          ·{" "}
                                          {item.proficiency ===
                                          "working-knowledge"
                                            ? "Working"
                                            : "Learning"}
                                        </span>
                                      )}

                                      {isConnected && !isSelected && (
                                        <span className="px-1.5 py-0.5 rounded bg-[#0C0C0C] text-[#D0FF35] text-[9px] uppercase font-bold">
                                          Linked
                                        </span>
                                      )}

                                      {refCount > 0 && (
                                        <span
                                          className={cn(
                                            "px-1.5 py-0.5 rounded-full text-[9px] font-bold",
                                            isSelected
                                              ? "bg-[#0C0C0C] text-[#D0FF35]"
                                              : item.proficiency === "hands-on"
                                              ? "bg-white/15 text-[#D0FF35]"
                                              : "bg-black/10 text-[#0C0C0C]"
                                          )}
                                        >
                                          {refCount}P
                                        </span>
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </section>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
