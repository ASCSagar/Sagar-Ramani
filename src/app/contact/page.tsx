import { ShieldCheck } from "lucide-react";

import { ContactChannelsStrip } from "@/components/contact/contact-channels-strip";
import { ContactForm } from "@/components/contact/contact-form";
import { profileData } from "@/data/profile";
import { siteConfig } from "@/data/site-config";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact",
  description: `Send an interactive digital letter to ${siteConfig.name} (${profileData.designation}) or connect via email, LinkedIn, or GitHub.`,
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
      <section className="relative w-full pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-[2.5vw]">
        <div className="max-w-4xl mx-auto space-y-10 sm:space-y-12">
          {/* Minimal Editorial Correspondence Lead (No Heavy Hero or Split Screen) */}
          <header className="space-y-4 border-b border-white/12 pb-8">
            <div className="inline-flex items-center gap-2">
              <span className="size-2 rounded-full bg-[#D0FF35]" />
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-white/60 font-semibold">
                06 {"//"} DIRECT CORRESPONDENCE
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-bold tracking-[-0.035em] text-white leading-[1.05]">
              Let&apos;s Discuss Engineering &amp; Architecture
            </h1>

            <p className="font-body text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">
              Reach out to {profileData.name} regarding software engineering
              opportunities, full-stack architecture, or project collaborations.
            </p>
          </header>

          {/* Interactive Paper-Inspired Digital Letter */}
          <ContactForm
            recipientName={profileData.name}
            recipientDesignation={profileData.designation}
            recipientLocation={siteConfig.location}
            recipientEmail={siteConfig.email}
            emailDeliveryConfigured={emailDeliveryConfigured}
          />

          {/* Horizontal Direct Contact Channels Strip with Email Copy */}
          <ContactChannelsStrip
            email={siteConfig.email}
            linkedinUrl={siteConfig.social.linkedin}
            githubUrl={siteConfig.social.github}
            location={siteConfig.location}
          />

          {/* Compact Privacy & Contact Policy Line */}
          <footer className="flex items-start gap-2.5 px-1 font-body text-xs text-white/55 leading-relaxed">
            <ShieldCheck
              className="mt-0.5 size-4 shrink-0 text-[#D0FF35]"
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold text-white/80">
                Privacy &amp; Contact Policy:
              </strong>{" "}
              Personal phone numbers are omitted by default, and visitor phone
              numbers are never required.
            </p>
          </footer>
        </div>
      </section>
    </div>
  );
}
