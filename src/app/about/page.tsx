import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Code2,
  Compass,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  Server,
  ShieldCheck,
} from "lucide-react";

import { ParallaxImage } from "@/components/animations/scroll-reveal";
import { GitHubIcon, LinkedInIcon } from "@/components/shared/social-icons";
import { educationData } from "@/data/education";
import { getTotalCareerDurationFormatted } from "@/data/experience";
import { profileData } from "@/data/profile";
import { siteConfig } from "@/data/site-config";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About",
  description: `About ${profileData.name}, ${profileData.designation} with ${profileData.experience} of full-stack software development experience in Vadodara, Gujarat, India.`,
  path: "/about",
});

export default function AboutPage() {
  const totalTenure = getTotalCareerDurationFormatted();

  const expertisePillars = [
    {
      number: "01",
      title: "Full Stack Development",
      icon: Layers,
      content: profileData.aboutNarrative.fullStackExpertise,
    },
    {
      number: "02",
      title: "Frontend Engineering",
      icon: Code2,
      content: profileData.aboutNarrative.frontendExpertise,
    },
    {
      number: "03",
      title: "Backend & API Engineering",
      icon: Server,
      content: profileData.aboutNarrative.backendExpertise,
    },
    {
      number: "04",
      title: "Enterprise Applications",
      icon: Briefcase,
      content: profileData.aboutNarrative.enterpriseExperience,
    },
    {
      number: "05",
      title: "AI Integration & Automation",
      icon: Bot,
      content: profileData.aboutNarrative.aiAutomationExperience,
    },
    {
      number: "06",
      title: "Development Philosophy",
      icon: Compass,
      content: profileData.aboutNarrative.developmentPhilosophy,
    },
  ];

  return (
    <div className="w-full bg-[#0C0C0C] text-[#FAF8F5] select-none">
      {/* 1. EDITORIAL PAGE HEADER */}
      <section className="relative w-full border-b border-white/10 pt-28 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto flex flex-col gap-6 sm:gap-8">
          {/* Eyebrow Pill */}
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#D0FF35] animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-white/50 font-semibold">
              01 {"//"} BIOGRAPHY &amp; ENGINEERING PROFILE
            </span>
          </div>

          {/* Oversized Headline */}
          <div className="max-w-5xl">
            <h1 className="font-display text-[clamp(2.5rem,5.5vw,5.5rem)] font-bold tracking-[-0.035em] text-white leading-[1.05]">
              Architecting Scalable Systems &amp; Modern Digital Experiences
            </h1>
            <p className="mt-4 sm:mt-6 font-body text-base sm:text-xl text-white/70 max-w-3xl leading-relaxed">
              {profileData.headline}
            </p>
          </div>

          {/* Hairline Metadata Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-white/10 pt-6 font-mono text-xs text-white/60">
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                IDENTITY
              </span>
              <span className="text-white font-medium">{profileData.name}</span>
            </div>
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                DESIGNATION
              </span>
              <span className="text-white font-medium">{profileData.designation}</span>
            </div>
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                LOCATION
              </span>
              <span className="text-white font-medium">{profileData.location}</span>
            </div>
            <div>
              <span className="block text-white/30 uppercase tracking-widest text-[10px] mb-1">
                EXPERIENCE
              </span>
              <span className="text-[#D0FF35] font-semibold">{profileData.experience} ({totalTenure})</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BIOGRAPHY & VISUAL OVERVIEW */}
      <section className="relative w-full border-b border-white/10 py-16 sm:py-24 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Visual Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 shadow-2xl">
              <ParallaxImage className="relative aspect-[4/5] w-full">
                <Image
                  src={profileData.aboutImage}
                  alt={`${profileData.name}, ${profileData.designation}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-700"
                />
              </ParallaxImage>

              {/* Inset Portrait Avatar */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl backdrop-blur-md bg-black/75 border border-white/15 flex items-center gap-3">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-[#D0FF35]/30">
                  <Image
                    src={profileData.portraitImage}
                    alt={`${profileData.name} portrait`}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-heading text-sm font-bold text-white truncate">
                    {profileData.name}
                  </p>
                  <p className="font-mono text-[11px] text-white/60 truncate">
                    {profileData.designation}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Contact & Verified Channels */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={`mailto:${siteConfig.email}`}
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-medium text-white/80 hover:bg-[#D0FF35] hover:text-[#0C0C0C] hover:border-[#D0FF35] transition-all"
              >
                <Mail className="size-3.5 text-[#D0FF35] group-hover:text-[#0C0C0C]" />
                <span>Email</span>
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-medium text-white/80 hover:bg-[#D0FF35] hover:text-[#0C0C0C] hover:border-[#D0FF35] transition-all"
              >
                <LinkedInIcon className="size-3.5" />
                <span>LinkedIn ↗</span>
              </a>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-medium text-white/80 hover:bg-[#D0FF35] hover:text-[#0C0C0C] hover:border-[#D0FF35] transition-all"
              >
                <GitHubIcon className="size-3.5" />
                <span>GitHub ↗</span>
              </a>
            </div>
          </div>

          {/* Narrative Column */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-[#D0FF35] font-semibold">
                EXECUTIVE SUMMARY
              </span>
              <p className="font-body text-lg sm:text-xl text-white/90 leading-relaxed font-light">
                {profileData.summary}
              </p>
              <p className="font-body text-sm sm:text-base text-white/70 leading-relaxed">
                {profileData.aboutNarrative.careerOverview}
              </p>
            </div>

            {/* Core Competencies List */}
            <div className="border-t border-white/10 pt-6 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-white/40 font-semibold block">
                CORE TECHNICAL COMPETENCIES
              </span>
              <div className="flex flex-wrap gap-2">
                {profileData.expertise.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-white/80 hover:border-[#D0FF35]/50 transition-colors"
                  >
                    <span className="size-1.5 rounded-full bg-[#D0FF35]" />
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="border-t border-white/10 pt-6 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#D0FF35] px-6 py-3 font-mono text-xs font-semibold text-[#0C0C0C] uppercase tracking-wide transition-all hover:bg-white active:scale-95 shadow-sm"
              >
                <span>Explore Projects</span>
                <ArrowRight className="size-3.5" />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-6 py-3 font-mono text-xs font-medium text-white uppercase tracking-wide hover:bg-white/10 transition-all active:scale-95"
              >
                <FileText className="size-3.5" />
                <span>View Résumé</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-6 py-3 font-mono text-xs font-medium text-white uppercase tracking-wide hover:bg-white/10 transition-all active:scale-95"
              >
                <Mail className="size-3.5" />
                <span>Contact Me</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ENGINEERING PILLARS & ARCHITECTURAL PHILOSOPHY */}
      <section className="relative w-full border-b border-white/10 py-16 sm:py-24 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="size-2 rounded-full bg-[#D0FF35]" />
                <span className="font-mono text-xs uppercase tracking-widest text-white/50 font-semibold">
                  02 {"//"} ENGINEERING PILLARS
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Technical Foundations &amp; Architecture
              </h2>
            </div>
            <p className="font-mono text-xs text-white/40 max-w-sm">
              Core paradigms governing full stack delivery, API design, and automation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {expertisePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-[#D0FF35]/40 transition-all duration-300"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#D0FF35]">
                        {pillar.number}
                      </span>
                      <Icon className="size-5 text-white/50 group-hover:text-[#D0FF35] transition-colors" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-white/70 leading-relaxed">
                      {pillar.content}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PROFESSIONAL STRENGTHS */}
      <section className="relative w-full border-b border-white/10 py-16 sm:py-24 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="size-2 rounded-full bg-[#D0FF35]" />
                <span className="font-mono text-xs uppercase tracking-widest text-white/50 font-semibold">
                  03 {"//"} ARCHITECTURAL STRENGTHS
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Proven Delivery Capabilities
              </h2>
            </div>
            <p className="font-mono text-xs text-white/40 max-w-sm">
              Demonstrated production competencies across enterprise applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {profileData.strengths.map((strength, index) => (
              <div
                key={strength.id}
                className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-white/25 transition-all space-y-3"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#D0FF35] font-semibold">
                    0{index + 1}
                  </span>
                  <span className="h-px flex-1 bg-white/10" />
                  <ShieldCheck className="size-4 text-[#D0FF35]" />
                </div>
                <h3 className="font-heading text-lg font-bold text-white">
                  {strength.title}
                </h3>
                <p className="font-body text-xs sm:text-sm text-white/70 leading-relaxed">
                  {strength.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ACADEMIC FOUNDATIONS & CREDENTIALS (INTEGRATED EDUCATION SECTION) */}
      <section
        id="education"
        className="relative w-full border-b border-white/10 py-16 sm:py-24 px-4 sm:px-6 lg:px-[2.5vw] scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="size-2 rounded-full bg-[#D0FF35]" />
                <span className="font-mono text-xs uppercase tracking-widest text-white/50 font-semibold">
                  04 {"//"} ACADEMIC FOUNDATIONS
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Education &amp; Qualifications
              </h2>
            </div>
            <p className="font-mono text-xs text-white/40 max-w-sm">
              Verified undergraduate Computer Engineering degree and scientific foundations.
            </p>
          </div>

          <div className="space-y-6">
            {educationData.map((edu, index) => (
              <div
                key={edu.id}
                className="group relative p-6 sm:p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-[#D0FF35]/40 transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#D0FF35] font-semibold">
                        0{index + 1}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-wider text-white/40">
                        {edu.period}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-white group-hover:text-[#D0FF35] transition-colors">
                      {edu.degree}
                      {edu.specialization ? ` (${edu.specialization})` : ""}
                    </h3>

                    <p className="font-body text-sm font-medium text-white/80">
                      {edu.institution}
                      {edu.location ? ` · ${edu.location}` : ""}
                    </p>

                    <p className="font-body text-xs sm:text-sm text-white/60 leading-relaxed pt-2">
                      {edu.summary}
                    </p>
                  </div>

                  <div className="shrink-0 self-start lg:self-auto">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#D0FF35]/30 bg-[#D0FF35]/10 px-4 py-1.5 font-mono text-xs font-semibold text-[#D0FF35]">
                      <GraduationCap className="size-3.5" />
                      <span>{edu.scoreLabel}: {edu.grade}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. NEXT NAVIGATION STRIP */}
      <section className="relative w-full py-16 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-2xl border border-white/10 bg-white/[0.02]">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-heading text-xl font-bold text-white">
              Explore Professional Experience
            </h3>
            <p className="font-body text-xs sm:text-sm text-white/60">
              Review confirmed tenures across La Net Team, Anant Soft Computing, and ETD.
            </p>
          </div>
          <Link
            href="/experience"
            className="inline-flex items-center gap-2 rounded-full bg-[#D0FF35] px-6 py-3 font-mono text-xs font-bold text-[#0C0C0C] uppercase tracking-wider hover:bg-white transition-colors"
          >
            <span>View Experience Timeline</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
