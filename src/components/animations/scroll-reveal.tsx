"use client";

import { useRef, type ReactNode } from "react";

import { useAnimationSettings } from "@/components/providers/animation-provider";
import { MOTION_EASES } from "@/config/motion";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  y?: number;
  x?: number;
  delay?: number;
  duration?: number;
  immediate?: boolean;
}

export function ScrollReveal({
  children,
  className,
}: ScrollRevealProps) {
  return <div className={className}>{children}</div>;
}

interface StaggerRevealProps {
  children: ReactNode;
  className?: string;
  itemSelector?: string;
  stagger?: number;
  y?: number;
  duration?: number;
}

export function StaggerReveal({
  children,
  className,
}: StaggerRevealProps) {
  return <div className={className}>{children}</div>;
}

interface MaskRevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left";
  delay?: number;
  duration?: number;
}

export function MaskReveal({
  children,
  className,
}: MaskRevealProps) {
  return <div className={cn("overflow-hidden", className)}>{children}</div>;
}

interface ParallaxImageProps {
  children: ReactNode;
  className?: string;
  speed?: number;
}

export function ParallaxImage({
  children,
  className,
  speed = 18,
}: ParallaxImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const { shouldReduceMotion } = useAnimationSettings();

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const inner = innerRef.current;
      if (!wrapper || !inner || shouldReduceMotion) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        gsap.fromTo(
          inner,
          { yPercent: -speed / 2, scale: 1.08 },
          {
            yPercent: speed / 2,
            scale: 1.08,
            ease: MOTION_EASES.gsap.none,
            scrollTrigger: {
              trigger: wrapper,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: wrapperRef, dependencies: [shouldReduceMotion, speed] }
  );

  return (
    <div ref={wrapperRef} className={cn("overflow-hidden", className)}>
      <div ref={innerRef} className="relative h-full w-full">
        {children}
      </div>
    </div>
  );
}
