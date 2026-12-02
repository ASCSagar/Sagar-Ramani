"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";

import { GitHubIcon, LinkedInIcon } from "@/components/shared/social-icons";
import { cn } from "@/lib/utils";

interface ContactChannelsStripProps {
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  location: string;
}

export function ContactChannelsStrip({
  email,
  linkedinUrl,
  githubUrl,
  location,
}: ContactChannelsStripProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        setCopied(true);
      }
    } catch {
      // Clipboard API unavailable in restricted contexts; fall back silently
      setCopied(false);
    }
  };

  return (
    <section aria-label="Direct contact channels" className="w-full">
      <div className="rounded-2xl border border-white/12 bg-[#111111] overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {/* 1. Direct Email + Copy */}
          <div className="p-5 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                <Mail className="size-3.5 text-[#D0FF35]" aria-hidden="true" />
                Direct Email
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? "Email copied to clipboard" : "Copy email address"}
                className={cn(
                  "inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider border transition-colors cursor-pointer",
                  copied
                    ? "bg-[#D0FF35] text-[#0C0C0C] border-[#D0FF35] font-bold"
                    : "bg-black/50 text-white/75 border-white/15 hover:border-[#D0FF35] hover:text-[#D0FF35]"
                )}
              >
                {copied ? (
                  <>
                    <Check className="size-3" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={`mailto:${email}`}
              className="font-mono text-xs sm:text-sm font-semibold text-white hover:text-[#D0FF35] transition-colors break-all"
            >
              {email}
            </a>
          </div>

          {/* 2. LinkedIn */}
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 flex flex-col justify-between gap-3 hover:bg-white/[0.03] transition-colors"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                <LinkedInIcon className="size-3.5 text-[#D0FF35]" />
                LinkedIn
              </span>
              <ArrowUpRight
                className="size-3.5 text-white/35 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D0FF35]"
                aria-hidden="true"
              />
            </div>
            <span className="font-mono text-xs sm:text-sm font-semibold text-white group-hover:text-[#D0FF35] transition-colors truncate">
              linkedin.com/in/sagar-ramani
            </span>
          </a>

          {/* 3. GitHub */}
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 flex flex-col justify-between gap-3 hover:bg-white/[0.03] transition-colors"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                <GitHubIcon className="size-3.5 text-[#D0FF35]" />
                GitHub
              </span>
              <ArrowUpRight
                className="size-3.5 text-white/35 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D0FF35]"
                aria-hidden="true"
              />
            </div>
            <span className="font-mono text-xs sm:text-sm font-semibold text-white group-hover:text-[#D0FF35] transition-colors truncate">
              github.com/SagarIR
            </span>
          </a>

          {/* 4. Location */}
          <div className="p-5 flex flex-col justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
              <MapPin className="size-3.5 text-[#D0FF35]" aria-hidden="true" />
              Location
            </span>
            <span className="font-mono text-xs sm:text-sm font-semibold text-white">
              {location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
