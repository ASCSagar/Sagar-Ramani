"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { useAnimationSettings } from "@/components/providers/animation-provider";
import { Input } from "@/components/ui/input";
import { MOTION_EASES, MOTION_VARIANTS } from "@/config/motion";
import {
  skillProficiencyLabels,
  skillsData,
  type SkillProficiency,
} from "@/data/skills";
import { cn } from "@/lib/utils";

const PROFICIENCY_FILTERS: Array<{ value: "all" | SkillProficiency; label: string }> = [
  { value: "all", label: "All Capabilities" },
  { value: "hands-on", label: skillProficiencyLabels["hands-on"] },
  { value: "working-knowledge", label: skillProficiencyLabels["working-knowledge"] },
  { value: "learning", label: skillProficiencyLabels.learning },
];

const PROFICIENCY_TAG_CLASS: Record<SkillProficiency, string> = {
  "hands-on": "border-[#D0FF35]/35 bg-[#D0FF35]/10 text-[#D0FF35]",
  "working-knowledge": "border-white/20 bg-white/[0.06] text-white/85",
  learning: "border-dashed border-white/20 bg-transparent text-white/60",
};

export function SkillsMatrix() {
  const [query, setQuery] = useState("");
  const [proficiencyFilter, setProficiencyFilter] = useState<"all" | SkillProficiency>("all");
  const { shouldReduceMotion } = useAnimationSettings();

  const filteredCategories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return skillsData
      .map((category) => {
        const matchingItems = category.items.filter((item) => {
          const matchesProficiency =
            proficiencyFilter === "all" || item.proficiency === proficiencyFilter;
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
    (sum, category) => sum + category.items.length,
    0
  );

  return (
    <div className="space-y-10">
      {/* Legend & Search Controls */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-white/40"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter skills or categories..."
              aria-label="Filter skills or categories"
              className="h-11 rounded-full border-white/15 bg-black/40 pl-10 text-sm text-white placeholder:text-white/40 focus-visible:border-[#D0FF35]"
            />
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
                      : "border-white/15 bg-white/5 text-white/75 hover:border-white/30 hover:text-white"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs text-white/50">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono uppercase tracking-wider text-white/40">
              Proficiency Legend:
            </span>
            <span
              className={cn(
                "rounded-full border px-3 py-1 font-mono text-[11px]",
                PROFICIENCY_TAG_CLASS["hands-on"]
              )}
            >
              {skillProficiencyLabels["hands-on"]}
            </span>
            <span
              className={cn(
                "rounded-full border px-3 py-1 font-mono text-[11px]",
                PROFICIENCY_TAG_CLASS["working-knowledge"]
              )}
            >
              {skillProficiencyLabels["working-knowledge"]}
            </span>
            <span
              className={cn(
                "rounded-full border px-3 py-1 font-mono text-[11px]",
                PROFICIENCY_TAG_CLASS.learning
              )}
            >
              {skillProficiencyLabels.learning}
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono">
            <span aria-live="polite">
              Showing <span className="text-[#D0FF35] font-semibold">{totalVisibleSkills}</span>{" "}
              skills across {filteredCategories.length} categories
            </span>
            {query.length > 0 || proficiencyFilter !== "all" ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setProficiencyFilter("all");
                }}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-white/80 hover:border-[#D0FF35] hover:text-[#D0FF35] transition-colors cursor-pointer"
              >
                <X className="size-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Skill Categories Directory */}
      <AnimatePresence mode="wait">
        {filteredCategories.length === 0 ? (
          <motion.div
            key="empty-skills"
            initial={shouldReduceMotion ? false : MOTION_VARIANTS.filterItem.initial}
            animate={MOTION_VARIANTS.filterItem.animate}
            exit={shouldReduceMotion ? undefined : MOTION_VARIANTS.filterItem.exit}
            className="rounded-2xl border border-white/10 bg-white/[0.02] py-16 px-6 text-center space-y-4"
          >
            <p className="font-heading text-xl font-bold text-white">No matching skills found</p>
            <p className="font-body text-sm text-white/60">
              Adjust your search keyword or proficiency filter to view all skill categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setProficiencyFilter("all");
              }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-2.5 font-mono text-xs font-semibold text-white hover:bg-[#D0FF35] hover:text-[#0C0C0C] hover:border-[#D0FF35] transition-all cursor-pointer"
            >
              Clear Filters
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="skills-grid"
            layout={!shouldReduceMotion}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredCategories.map((category, index) => (
              <motion.div
                key={category.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : MOTION_VARIANTS.filterItem.initial}
                animate={MOTION_VARIANTS.filterItem.animate}
                transition={{ duration: 0.24, ease: MOTION_EASES.framer.out }}
                className="h-full"
              >
                <div className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 hover:border-[#D0FF35]/40 transition-all duration-300">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#D0FF35]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-white/60">
                        {category.items.length} skills
                      </span>
                    </div>

                    <div className="space-y-2 border-b border-white/10 pb-4">
                      <h2 className="font-heading text-lg font-bold text-white group-hover:text-[#D0FF35] transition-colors">
                        {category.title}
                      </h2>
                      <p className="font-body text-xs sm:text-sm leading-relaxed text-white/60">
                        {category.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {category.items.map((item) => (
                        <span
                          key={item.name}
                          title={skillProficiencyLabels[item.proficiency]}
                          className={cn(
                            "inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs transition-transform hover:-translate-y-0.5",
                            PROFICIENCY_TAG_CLASS[item.proficiency]
                          )}
                        >
                          <span>{item.name}</span>
                          {item.proficiency !== "hands-on" ? (
                            <span className="ml-1.5 text-[10px] opacity-75">
                              · {item.proficiency === "working-knowledge" ? "Working" : "Learning"}
                            </span>
                          ) : null}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
