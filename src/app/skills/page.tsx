import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getSkillProjectMap } from "@/components/skills/skill-relations";
import { SkillsMatrix } from "@/components/skills/skills-matrix";
import { skillsData } from "@/data/skills";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Skills",
  description:
    "Interactive engineering capability explorer across programming languages, React/Next.js frontend, Node.js and Django backend, databases, APIs, AI automation, and developer tooling.",
  path: "/skills",
});

export default function SkillsPage() {
  const totalSkills = skillsData.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );
  const handsOnCount = skillsData.reduce(
    (sum, cat) =>
      sum + cat.items.filter((i) => i.proficiency === "hands-on").length,
    0
  );
  const workingCount = skillsData.reduce(
    (sum, cat) =>
      sum +
      cat.items.filter((i) => i.proficiency === "working-knowledge").length,
    0
  );
  const learningCount = skillsData.reduce(
    (sum, cat) =>
      sum + cat.items.filter((i) => i.proficiency === "learning").length,
    0
  );

  const projectReferencesBySkill = getSkillProjectMap();

  return (
    <div className="relative w-full bg-[#0C0C0C] text-[#FAF8F5] select-none">
      {/* Subtle architectural graph texture on dark obsidian canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* 1. EDITORIAL PAGE HEADER (CONSISTENT DARK CANVAS + WARM PAPER LEDGER) */}
      <section className="relative z-10 w-full border-b border-white/10 pt-14 sm:pt-16 lg:pt-20 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            {/* Editorial Headline Column */}
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/15 text-[#FAF8F5]">
                <span className="size-2 rounded-full bg-[#D0FF35]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/75 font-semibold">
                  04 {"//"} INTERACTIVE ENGINEERING EXPLORER
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.35rem,5vw,4.75rem)] font-bold tracking-[-0.035em] text-white leading-[1.04]">
                Structured Capability Matrix &amp; Engineering Stack
              </h1>

              <p className="font-body text-base sm:text-xl text-white/75 max-w-3xl leading-relaxed">
                Explore verified technical capabilities across production hands-on experience, working knowledge, and active learning—connected interactively by domain and project usage.
              </p>
            </div>

            {/* Warm Off-White Editorial Ledger Card */}
            <div className="lg:col-span-4 rounded-2xl border border-white/15 bg-[#F4F4F0] text-[#0C0C0C] p-5 sm:p-6 space-y-3 font-mono text-xs shadow-lg">
              <div className="flex items-center justify-between border-b border-black/10 pb-2.5">
                <span className="text-[#5C5953] uppercase tracking-wider">
                  Domains
                </span>
                <span className="font-bold text-[#0C0C0C]">
                  {skillsData.length} Categories
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-black/10 pb-2.5">
                <span className="text-[#5C5953] uppercase tracking-wider">
                  Total Skills
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#D0FF35] text-[#0C0C0C] font-bold">
                  {totalSkills} Verified
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-black/10 pb-2.5">
                <span className="text-[#5C5953] uppercase tracking-wider">
                  Hands-on
                </span>
                <span className="font-bold text-[#0C0C0C]">
                  {handsOnCount} Core Technologies
                </span>
              </div>
              <div className="flex items-center justify-between pt-0.5">
                <span className="text-[#5C5953] uppercase tracking-wider">
                  Working / Learning
                </span>
                <span className="font-semibold text-[#3E3C37]">
                  {workingCount} Working · {learningCount} Learning
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE ENGINEERING EXPLORER */}
      <section className="relative z-10 w-full border-b border-white/10 py-10 sm:py-16 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto">
          <SkillsMatrix projectReferencesBySkill={projectReferencesBySkill} />
        </div>
      </section>

      {/* 3. NEXT NAVIGATION STRIP */}
      <section className="relative z-10 w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 p-7 sm:p-9 rounded-3xl bg-[#111111] text-[#FAF8F5] border border-white/12">
          <div className="space-y-1.5 text-center sm:text-left">
            <span className="inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-[#D0FF35] font-semibold">
              Next Step
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Inspect Applied Technologies in Production
            </h3>
            <p className="font-body text-xs sm:text-sm text-white/65">
              Filter case studies by stack or review role-tailored engineering résumés.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[#D0FF35] px-6 py-3 font-mono text-xs font-bold text-[#0C0C0C] uppercase tracking-wider hover:bg-white transition-colors"
            >
              <span>Browse Projects</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-transparent px-6 py-3 font-mono text-xs font-medium text-white uppercase tracking-wide hover:border-[#D0FF35] hover:text-[#D0FF35] transition-colors"
            >
              <span>View Résumé</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
