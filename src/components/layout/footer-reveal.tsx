"use client";

import { useEffect, useRef, useState } from "react";
import { useAnimationSettings } from "@/components/providers/animation-provider";

interface FooterRevealProps {
  children: React.ReactNode;
}

// 80px fixed header height
const HEADER_HEIGHT = 80;

export function FooterReveal({ children }: FooterRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const footerContentRef = useRef<HTMLDivElement>(null);
  const [footerHeight, setFooterHeight] = useState<number>(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isSupported, setIsSupported] = useState(true);

  const { shouldReduceMotion } = useAnimationSettings();

  useEffect(() => {
    const content = footerContentRef.current;
    if (!content) return;

    const updateDimensions = () => {
      const inner = content.firstElementChild as HTMLElement | null;
      const height = inner ? inner.offsetHeight : content.scrollHeight;
      const windowHeight = window.innerHeight;
      const availableHeight = windowHeight - HEADER_HEIGHT;

      // On mobile/tablet or when screen height is too small to accommodate the footer below the header,
      // fall back to natural static flow so every single link and word is reachable without clipping.
      const isSmallScreen = window.innerWidth < 1024 || windowHeight < 600;
      if (shouldReduceMotion || isSmallScreen || height > availableHeight + 30) {
        setIsSupported(false);
        setFooterHeight(height);
      } else {
        setIsSupported(true);
        // The scrollable distance should be the usable viewport height or footer height,
        // ensuring Section 09 completely clears the fixed header at the bottom of the page.
        setFooterHeight(Math.max(height, availableHeight));
      }
    };

    updateDimensions();

    const resizeObserver = new ResizeObserver(() => {
      updateDimensions();
    });
    resizeObserver.observe(content);

    window.addEventListener("resize", updateDimensions);

    // IntersectionObserver to only show the fixed footer when near or entering viewport
    const container = containerRef.current;
    let io: IntersectionObserver | null = null;
    if (container) {
      io = new IntersectionObserver(
        ([entry]) => {
          setIsVisible(entry.isIntersecting);
        },
        { rootMargin: "400px 0px 400px 0px" }
      );
      io.observe(container);
    }

    return () => {
      resizeObserver.disconnect();
      if (io) io.disconnect();
      window.removeEventListener("resize", updateDimensions);
    };
  }, [shouldReduceMotion]);

  // Fallback for reduced motion or overflowing screens: render normal static block flow
  if (shouldReduceMotion || !isSupported) {
    return <div className="relative z-0 w-full print:hidden">{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      className="relative z-0 w-full print:hidden"
      style={{ height: footerHeight > 0 ? `${footerHeight}px` : "auto" }}
    >
      <div
        ref={footerContentRef}
        className="fixed bottom-0 left-0 w-full z-0 will-change-transform"
        style={{
          height: footerHeight > 0 ? `${footerHeight}px` : "auto",
          visibility: isVisible ? "visible" : "hidden",
          pointerEvents: isVisible ? "auto" : "none",
        }}
      >
        {children}
      </div>
    </div>
  );
}
