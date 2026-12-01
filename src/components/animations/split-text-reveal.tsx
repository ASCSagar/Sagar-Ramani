"use client";

type HeadingTag = "h1" | "h2" | "h3" | "p" | "span";

interface SplitTextRevealProps {
  text: string;
  as?: HeadingTag;
  id?: string;
  className?: string;
  splitBy?: "words" | "lines" | "chars";
  delay?: number;
  duration?: number;
  stagger?: number;
  immediate?: boolean;
}

export function SplitTextReveal({
  text,
  as: Tag = "h2",
  id,
  className,
}: SplitTextRevealProps) {
  return (
    <Tag id={id} className={className}>
      {text}
    </Tag>
  );
}

export const TextReveal = SplitTextReveal;
