import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SkillsMatrix } from "@/components/skills/skills-matrix";
import { skillsData } from "@/data/skills";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Skills",
  description:
    "Categorized technical skills across programming languages, React/Next.js frontend, Node.js and Django backend, databases, APIs, AI automation, and developer tooling.",
  path: "/skills",
});

export default function SkillsPage() {
  const totalSkills = skillsData.reduce((sum, cat) => sum + cat.items.length, 0);
  const handsOnCount = skillsData.reduce(
    (sum, cat) => sum + cat.items.filter((i) => i.proficiency === "hands-on").length,
    0
  );

  return (
    <div className="w-full bg-[#0C0C0C] text-[#FAF8F5] select-none">
      {/* 1. EDITORIAL PAGE HEADER */}
      <section className="relative w-full border-b border-white/10 pt-28 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto flex flex-col gap-6 sm:gap-8">
          {/* Eyebrow Pill */}
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#D0FF35] animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-white/50 font-semibold">
              04 {"//"} TECHNICAL CAPABILITIES &amp; DIRECTORY
            </span>
          </div>

          {/* Oversized Headline */}
          <div className="max-w-5xl">
            <h1 className="font-display text-[clamp(2.5rem,5.5vw,5.5rem)] font-bold tracking-[-0.035em] text-white leading-[1.05]">
              Structured Capability Matrix &amp; Engineering Stack
            </h1>
            <p className="mt-4 sm:mt-6 font-body text-base sm:text-xl text-white/70 max-w-3xl leading-relaxed">
              Structured capability directory distinguishing production hands-on experience, working knowledge, and technologies currently being explored, without arbitrary percentage bars.
            </p>
          </div>

          {/* Hairline Metadata Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-white/10 pt-6 font-mono text-xs text-white/60">
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                CATEGORIES
              </span>
              <span className="text-white font-medium">{skillsData.length} Domains</span>
            </div>
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                TOTAL CAPABILITIES
              </span>
              <span className="text-[#D0FF35] font-semibold">{totalSkills} Verified Skills</span>
            </div>
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                PRODUCTION HANDS-ON
              </span>
              <span className="text-white font-medium">{handsOnCount} Core Technologies</span>
            </div>
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                EVALUATION BASIS
              </span>
              <span className="text-white/80 font-medium">Production Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITY DIRECTORY */}
      <section className="relative w-full border-b border-white/10 py-12 sm:py-20 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto">
          <SkillsMatrix />
        </div>
      </section>

      {/* 3. NEXT NAVIGATION STRIP */}
      <section className="relative w-full py-16 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-2xl border border-white/10 bg-white/[0.02]">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-heading text-xl font-bold text-white">
              Inspect Applied Technologies in Production
            </h3>
            <p className="font-body text-xs sm:text-sm text-white/60">
              Filter case studies by stack or review role-tailored engineering résumés.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#D0FF35] px-6 py-3 font-mono text-xs font-bold text-[#0C0C0C] uppercase tracking-wider hover:bg-white transition-colors"
            >
              <span>Browse Projects</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-6 py-3 font-mono text-xs font-medium text-white uppercase tracking-wide hover:bg-white/10 transition-all"
            >
              <span>View Résumé</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
