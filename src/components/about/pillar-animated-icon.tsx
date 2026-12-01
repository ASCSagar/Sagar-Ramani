"use client";

import { useAnimationSettings } from "@/components/providers/animation-provider";
import { cn } from "@/lib/utils";

interface PillarAnimatedIconProps {
  index: number;
}

export function PillarAnimatedIcon({ index }: PillarAnimatedIconProps) {
  const { shouldReduceMotion } = useAnimationSettings();
  const animEnabled = !shouldReduceMotion;

  switch (index) {
    case 0:
      // 01: Full Stack Development — 3 vertical architecture layers gently cascading
      return (
        <svg
          viewBox="0 0 28 28"
          aria-hidden="true"
          className="size-6 text-white/60 group-hover:text-[#D0FF35] transition-colors"
        >
          <path
            d="M14 4 L24 9 L14 14 L4 9 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            className={cn(
              "transition-transform duration-500",
              animEnabled && "group-hover:-translate-y-0.5"
            )}
          />
          <path
            d="M4 14 L14 19 L24 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn(
              "opacity-80 transition-transform duration-500",
              animEnabled && "group-hover:scale-105 origin-center"
            )}
          />
          <path
            d="M4 19 L14 24 L24 19"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn(
              "opacity-60 transition-transform duration-500",
              animEnabled && "group-hover:translate-y-0.5"
            )}
          />
        </svg>
      );

    case 1:
      // 02: Frontend Engineering — Expanding responsive code brackets & cursor slash
      return (
        <svg
          viewBox="0 0 28 28"
          aria-hidden="true"
          className="size-6 text-white/60 group-hover:text-[#D0FF35] transition-colors"
        >
          <path
            d="M10 8 L4 14 L10 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn(
              "transition-transform duration-300",
              animEnabled && "group-hover:-translate-x-1"
            )}
          />
          <path
            d="M18 8 L24 14 L18 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn(
              "transition-transform duration-300",
              animEnabled && "group-hover:translate-x-1"
            )}
          />
          <line
            x1="15.5"
            y1="6.5"
            x2="12.5"
            y2="21.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            className={cn(
              "transition-transform duration-300 origin-center",
              animEnabled && "group-hover:rotate-12"
            )}
          />
        </svg>
      );

    case 2:
      // 03: Backend & API Engineering — Dual server nodes with pulsing status LEDs
      return (
        <svg
          viewBox="0 0 28 28"
          aria-hidden="true"
          className="size-6 text-white/60 group-hover:text-[#D0FF35] transition-colors"
        >
          <rect x="4" y="5" width="20" height="7" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <rect x="4" y="16" width="20" height="7" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle
            cx="8.5"
            cy="8.5"
            r="1.3"
            fill="#D0FF35"
            className={cn(animEnabled && "animate-pulse")}
          />
          <circle
            cx="8.5"
            cy="19.5"
            r="1.3"
            fill="#D0FF35"
            className={cn(animEnabled && "animate-pulse [animation-delay:0.4s]")}
          />
          <line
            x1="13"
            y1="8.5"
            x2="20"
            y2="8.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className={cn(
              "transition-all duration-300",
              animEnabled && "group-hover:stroke-[#D0FF35]"
            )}
          />
          <line
            x1="13"
            y1="19.5"
            x2="18"
            y2="19.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 3:
      // 04: Enterprise Applications — Multi-module suite grid with subtle active tile highlight
      return (
        <svg
          viewBox="0 0 28 28"
          aria-hidden="true"
          className="size-6 text-white/60 group-hover:text-[#D0FF35] transition-colors"
        >
          <rect x="4" y="4" width="8.5" height="8.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <rect
            x="15.5"
            y="4"
            width="8.5"
            height="8.5"
            rx="2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className={cn(
              "transition-transform duration-300 origin-center",
              animEnabled && "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            )}
          />
          <rect x="4" y="15.5" width="8.5" height="8.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <rect
            x="15.5"
            y="15.5"
            width="8.5"
            height="8.5"
            rx="2"
            fill="none"
            stroke="#D0FF35"
            strokeWidth="1.6"
            className={cn(
              "transition-transform duration-500 origin-center",
              animEnabled && "group-hover:rotate-45"
            )}
          />
        </svg>
      );

    case 4:
      // 05: AI Integration & Automation — Neural orbital ring + glowing core node
      return (
        <svg
          viewBox="0 0 28 28"
          aria-hidden="true"
          className="size-6 text-white/60 group-hover:text-[#D0FF35] transition-colors"
        >
          <circle
            cx="14"
            cy="14"
            r="9.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="4 3"
            className={cn(
              "origin-center",
              animEnabled && "animate-[spin_10s_linear_infinite]"
            )}
          />
          <circle cx="14" cy="14" r="3.5" fill="none" stroke="#D0FF35" strokeWidth="1.6" />
          <circle
            cx="14"
            cy="14"
            r="1.4"
            fill="#D0FF35"
            className={cn(animEnabled && "animate-pulse")}
          />
        </svg>
      );

    case 5:
    default:
      // 06: Development Philosophy — Precision compass dial rotating needle smoothly
      return (
        <svg
          viewBox="0 0 28 28"
          aria-hidden="true"
          className="size-6 text-white/60 group-hover:text-[#D0FF35] transition-colors"
        >
          <circle cx="14" cy="14" r="10" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <polygon
            points="17.5,10.5 15.2,15.2 10.5,17.5 12.8,12.8"
            fill="none"
            stroke="#D0FF35"
            strokeWidth="1.6"
            strokeLinejoin="round"
            className={cn(
              "origin-center transition-transform duration-500",
              animEnabled && "group-hover:rotate-45"
            )}
          />
        </svg>
      );
  }
}
