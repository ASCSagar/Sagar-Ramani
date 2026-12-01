"use client";

import { Bot, Code2, Layers } from "lucide-react";

import { cn } from "@/lib/utils";

interface Token {
  id: string;
  type: "word" | "pill";
  text?: string;
  highlight?: boolean;
  icon?: "code" | "layers" | "bot";
}

const STATEMENT_TOKENS: Token[] = [
  { id: "t1", type: "word", text: "I'm" },
  { id: "t2", type: "word", text: "a" },
  { id: "t3", type: "word", text: "Full", highlight: true },
  { id: "t4", type: "word", text: "Stack", highlight: true },
  { id: "t5", type: "word", text: "Software", highlight: true },
  { id: "t6", type: "word", text: "Developer", highlight: true },
  { id: "t7", type: "pill", icon: "code" },
  { id: "t8", type: "word", text: "with" },
  { id: "t9", type: "word", text: "4+" },
  { id: "t10", type: "word", text: "years" },
  { id: "t11", type: "word", text: "of" },
  { id: "t12", type: "word", text: "experience" },
  { id: "t13", type: "word", text: "building" },
  { id: "t14", type: "word", text: "scalable" },
  { id: "t15", type: "word", text: "web" },
  { id: "t16", type: "word", text: "applications," },
  { id: "t17", type: "word", text: "enterprise", highlight: true },
  { id: "t18", type: "word", text: "SaaS", highlight: true },
  { id: "t19", type: "word", text: "platforms", highlight: true },
  { id: "t20", type: "pill", icon: "layers" },
  { id: "t21", type: "word", text: "and" },
  { id: "t22", type: "word", text: "intelligent" },
  { id: "t23", type: "word", text: "AI-powered", highlight: true },
  { id: "t24", type: "word", text: "solutions.", highlight: true },
  { id: "t25", type: "pill", icon: "bot" },
];

export function TextRevealSection() {
  return (
    <section
      id="statement"
      aria-label="Professional Statement"
      className="relative flex min-h-[75vh] w-full flex-col justify-center bg-background px-4 sm:px-6 md:px-[2.5vw] py-16 sm:py-20 lg:py-24"
    >
      {/* Restrict paragraph width to 81% on large desktop, leaving intentional negative space on the right */}
      <div className="w-full lg:w-[81%] text-left">
        <div className="mb-6 sm:mb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground font-semibold">
            02 {"//"} PROFESSIONAL STATEMENT
          </span>
        </div>

        <p
          aria-label="I'm a Full Stack Software Developer with 4+ years of experience building scalable web applications, enterprise SaaS platforms and intelligent AI-powered solutions."
          className="font-heading text-[clamp(2rem,4.5vw+0.25rem,5.25rem)] font-semibold leading-[1.18] tracking-[-0.03em] text-foreground select-none"
        >
          {STATEMENT_TOKENS.map((token, idx) => {
            const isLast = idx === STATEMENT_TOKENS.length - 1;

            if (token.type === "pill") {
              return (
                <span
                  key={token.id}
                  className="inline-flex align-middle items-center justify-center rounded-full border border-border/80 bg-surface-elevated/90 px-3 py-1 sm:px-4 sm:py-1.5 mx-1.5 shadow-sm -translate-y-0.5 sm:-translate-y-1 transition-colors hover:border-[#D0FF35]/60"
                  aria-hidden="true"
                >
                  {token.icon === "code" && (
                    <Code2 className="size-4 sm:size-6 lg:size-7 text-[#D0FF35]" />
                  )}
                  {token.icon === "layers" && (
                    <Layers className="size-4 sm:size-6 lg:size-7 text-[#D0FF35]" />
                  )}
                  {token.icon === "bot" && (
                    <Bot className="size-4 sm:size-6 lg:size-7 text-[#D0FF35]" />
                  )}
                </span>
              );
            }

            return (
              <span
                key={token.id}
                className={cn(
                  "inline-block",
                  token.highlight ? "text-[#D0FF35]" : "text-foreground"
                )}
              >
                {token.text}
                {!isLast ? "\u00A0" : ""}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
