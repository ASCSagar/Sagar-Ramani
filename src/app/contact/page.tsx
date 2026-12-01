import { ArrowUpRight, Info, Mail, MapPin, ShieldCheck } from "lucide-react";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { ContactForm } from "@/components/contact/contact-form";
import { GitHubIcon, LinkedInIcon } from "@/components/shared/social-icons";
import { profileData } from "@/data/profile";
import { siteConfig } from "@/data/site-config";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact",
  description: `Contact ${siteConfig.name} (${profileData.designation}) via the validated enquiry form, email, LinkedIn, or GitHub.`,
  path: "/contact",
});

export default function ContactPage() {
  const emailDeliveryConfigured = Boolean(
    process.env.RESEND_API_KEY &&
      process.env.CONTACT_FROM_EMAIL &&
      process.env.CONTACT_TO_EMAIL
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
              06 {"//"} DIRECT INQUIRIES &amp; COLLABORATION
            </span>
          </div>

          {/* Oversized Headline */}
          <div className="max-w-5xl">
            <h1 className="font-display text-[clamp(2.5rem,5.5vw,5.5rem)] font-bold tracking-[-0.035em] text-white leading-[1.05]">
              Let&apos;s Discuss Engineering &amp; Architecture
            </h1>
            <p className="mt-4 sm:mt-6 font-body text-base sm:text-xl text-white/70 max-w-3xl leading-relaxed">
              Reach out to {profileData.name} regarding software engineering opportunities, full-stack architecture, or project collaborations.
            </p>
          </div>

          {/* Direct Oversized Email Highlight */}
          <div className="border-t border-white/10 pt-6">
            <span className="block font-mono text-[10px] text-white/40 uppercase tracking-widest mb-2">
              WRITE DIRECTLY
            </span>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-block font-display text-[clamp(1.35rem,3vw,2.75rem)] font-bold tracking-tight text-[#D0FF35] hover:text-white transition-colors break-words [overflow-wrap:anywhere]"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      </section>

      {/* 2. CONTACT FORM & CHANNELS GRID */}
      <section className="relative w-full py-12 sm:py-20 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {/* Validated Form Column */}
            <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 lg:p-10 space-y-6">
              <div className="border-b border-white/10 pb-4 space-y-1">
                <span className="font-mono text-xs uppercase tracking-widest text-[#D0FF35] font-semibold">
                  MESSAGE PORTAL
                </span>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-white">
                  Send a Message
                </h2>
                <p className="font-body text-xs sm:text-sm text-white/60">
                  Validated client-side and server-side with rate limiting and honeypot spam protection.
                </p>
              </div>

              {!emailDeliveryConfigured ? (
                <div className="flex items-start gap-3 rounded-xl border border-white/15 bg-black/40 p-4 font-body text-xs text-white/65 leading-relaxed">
                  <Info className="mt-0.5 size-4 shrink-0 text-[#D0FF35]" aria-hidden="true" />
                  <p>
                    Live email dispatch via Resend is pending production environment credentials in this deployment preview. Validation and abuse checks remain active; you may also email directly at{" "}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-semibold text-[#D0FF35] hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                    .
                  </p>
                </div>
              ) : null}

              <ContactForm />
            </div>

            {/* Direct Channels & Policy Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-6">
                <div className="border-b border-white/10 pb-4 space-y-1">
                  <span className="font-mono text-xs uppercase tracking-widest text-white/40 font-semibold">
                    VERIFIED LINKS
                  </span>
                  <h2 className="font-heading text-xl font-bold text-white">
                    Direct Channels
                  </h2>
                  <p className="font-body text-xs text-white/60">
                    Approved professional contact links
                  </p>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 p-4 transition-all hover:border-[#D0FF35]/50"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail className="size-4 shrink-0 text-[#D0FF35]" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-white/40 uppercase tracking-wider">Email</p>
                        <p className="truncate font-semibold text-white group-hover:text-[#D0FF35] transition-colors">
                          {siteConfig.email}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-white/30 group-hover:text-[#D0FF35]" />
                  </a>

                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 p-4 transition-all hover:border-[#D0FF35]/50"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <LinkedInIcon className="size-4 shrink-0 text-[#D0FF35]" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-white/40 uppercase tracking-wider">LinkedIn</p>
                        <p className="truncate font-semibold text-white group-hover:text-[#D0FF35] transition-colors">
                          linkedin.com/in/sagar-ramani
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-white/30 group-hover:text-[#D0FF35]" />
                  </a>

                  <a
                    href={siteConfig.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 p-4 transition-all hover:border-[#D0FF35]/50"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <GitHubIcon className="size-4 shrink-0 text-[#D0FF35]" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-white/40 uppercase tracking-wider">GitHub</p>
                        <p className="truncate font-semibold text-white group-hover:text-[#D0FF35] transition-colors">
                          github.com/SagarIR
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-white/30 group-hover:text-[#D0FF35]" />
                  </a>

                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 p-4">
                    <MapPin className="size-4 shrink-0 text-[#D0FF35]" aria-hidden="true" />
                    <div>
                      <p className="text-[10px] text-white/40 uppercase tracking-wider">Location</p>
                      <p className="font-semibold text-white">{siteConfig.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Privacy & Contact Policy */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-[#D0FF35]" aria-hidden="true" />
                  <h3 className="font-heading text-sm font-bold text-white">
                    Privacy &amp; Contact Policy
                  </h3>
                </div>
                <p className="font-body text-xs leading-relaxed text-white/60">
                  Personal phone numbers are omitted by default, and visitor phone numbers are never required.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
