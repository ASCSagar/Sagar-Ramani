"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "motion/react";

const subscribeNoop = () => () => {};

function detectWebGLSupport(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

type GalleryKind = "saas" | "ai" | "enterprise";

interface PanelSpec {
  id: GalleryKind;
  position: [number, number, number];
  rotation: [number, number, number];
  size: [number, number, number];
  parallaxDepth: number;
  floatSpeed: number;
  floatPhase: number;
  isPrimary?: boolean;
}

const GALLERY_PANELS: PanelSpec[] = [
  // Back-left panel: SaaS Applications (multi-module workspace layout)
  {
    id: "saas",
    position: [-1.08, 0.36, -0.78],
    rotation: [0.06, 0.24, -0.03],
    size: [1.85, 1.24, 0.045],
    parallaxDepth: 0.14,
    floatSpeed: 0.72,
    floatPhase: 0.0,
  },
  // Center primary panel: AI Systems (prompt/reasoning interface)
  {
    id: "ai",
    position: [-0.04, 0.02, 0.05],
    rotation: [0.02, -0.1, 0.015],
    size: [2.05, 1.38, 0.055],
    parallaxDepth: 0.26,
    floatSpeed: 0.85,
    floatPhase: 1.9,
    isPrimary: true,
  },
  // Front-right panel: Enterprise Platforms (structured analytics & telemetry)
  {
    id: "enterprise",
    position: [0.98, -0.44, 0.78],
    rotation: [-0.04, -0.26, 0.03],
    size: [1.74, 1.14, 0.045],
    parallaxDepth: 0.4,
    floatSpeed: 0.95,
    floatPhase: 3.6,
  },
];

interface InterfaceGallerySceneProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

function PanelInterfaceDetails({ spec }: { spec: PanelSpec }) {
  const [w, h, d] = spec.size;
  const frontZ = d * 0.5 + 0.008;

  if (spec.id === "saas") {
    // Clean 2x3 modular SaaS grid + left sidebar chrome
    return (
      <group position={[0, 0, frontZ]}>
        {/* Top window bar */}
        <mesh position={[0, h * 0.37, 0]}>
          <planeGeometry args={[w * 0.86, 0.08]} />
          <meshBasicMaterial color="#1E1E1E" transparent opacity={0.9} />
        </mesh>
        {/* Top lime status pill */}
        <mesh position={[-w * 0.32, h * 0.37, 0.005]}>
          <planeGeometry args={[w * 0.18, 0.028]} />
          <meshBasicMaterial color="#D0FF35" transparent opacity={0.82} />
        </mesh>
        {/* Sidebar column */}
        <mesh position={[-w * 0.32, -h * 0.06, 0]}>
          <planeGeometry args={[w * 0.18, h * 0.66]} />
          <meshBasicMaterial color="#191919" transparent opacity={0.85} />
        </mesh>
        {/* Modular SaaS app cards (2 rows x 2 cols) */}
        {[
          [-0.02, 0.12],
          [0.34, 0.12],
          [-0.02, -0.24],
          [0.34, -0.24],
        ].map(([rx, ry], idx) => (
          <group key={idx} position={[w * rx, h * ry, 0]}>
            <mesh>
              <planeGeometry args={[w * 0.31, h * 0.28]} />
              <meshBasicMaterial
                color={idx === 1 ? "#1D2212" : "#1A1A1A"}
                transparent
                opacity={0.92}
              />
            </mesh>
            <mesh position={[-w * 0.06, h * 0.06, 0.004]}>
              <planeGeometry args={[w * 0.13, 0.022]} />
              <meshBasicMaterial
                color={idx === 1 ? "#D0FF35" : "#FAF8F5"}
                transparent
                opacity={idx === 1 ? 0.85 : 0.45}
              />
            </mesh>
            <mesh position={[0, -h * 0.04, 0.004]}>
              <planeGeometry args={[w * 0.22, 0.014]} />
              <meshBasicMaterial color="#FAF8F5" transparent opacity={0.18} />
            </mesh>
          </group>
        ))}
      </group>
    );
  }

  if (spec.id === "ai") {
    // Primary AI Systems interface: active pipeline blocks + prompt/stream frame
    return (
      <group position={[0, 0, frontZ]}>
        {/* Chrome header bar */}
        <mesh position={[0, h * 0.39, 0]}>
          <planeGeometry args={[w * 0.88, 0.085]} />
          <meshBasicMaterial color="#181C11" transparent opacity={0.95} />
        </mesh>
        {/* Accent indicator line */}
        <mesh position={[-w * 0.28, h * 0.39, 0.006]}>
          <planeGeometry args={[w * 0.26, 0.026]} />
          <meshBasicMaterial color="#D0FF35" />
        </mesh>
        {/* Right mode badge */}
        <mesh position={[w * 0.33, h * 0.39, 0.006]}>
          <planeGeometry args={[w * 0.14, 0.026]} />
          <meshBasicMaterial color="#FAF8F5" transparent opacity={0.38} />
        </mesh>

        {/* Left prompt/input container */}
        <mesh position={[-w * 0.23, -h * 0.05, 0]}>
          <planeGeometry args={[w * 0.4, h * 0.66]} />
          <meshBasicMaterial color="#161812" transparent opacity={0.92} />
        </mesh>
        {/* 3 clean prompt lines */}
        {[0.12, 0.02, -0.08].map((ry, idx) => (
          <mesh key={idx} position={[-w * (0.25 + idx * 0.02), h * ry, 0.005]}>
            <planeGeometry args={[w * (0.28 - idx * 0.05), 0.024]} />
            <meshBasicMaterial
              color={idx === 0 ? "#D0FF35" : "#FAF8F5"}
              transparent
              opacity={idx === 0 ? 0.88 : 0.34}
            />
          </mesh>
        ))}
        {/* Active neon button strip */}
        <mesh position={[-w * 0.29, -h * 0.24, 0.005]}>
          <planeGeometry args={[w * 0.18, 0.055]} />
          <meshBasicMaterial color="#D0FF35" transparent opacity={0.95} />
        </mesh>

        {/* Right AI structured module stages (stacked cleanly) */}
        {[0.16, -0.05, -0.26].map((ry, idx) => (
          <group key={idx} position={[w * 0.22, h * ry, 0]}>
            <mesh>
              <planeGeometry args={[w * 0.4, h * 0.17]} />
              <meshBasicMaterial
                color={idx === 1 ? "#1E2510" : "#181818"}
                transparent
                opacity={0.94}
              />
            </mesh>
            <mesh position={[-w * 0.14, 0, 0.005]}>
              <planeGeometry args={[0.036, 0.036]} />
              <meshBasicMaterial
                color={idx === 1 ? "#D0FF35" : "#FAF8F5"}
                transparent
                opacity={idx === 1 ? 0.95 : 0.42}
              />
            </mesh>
            <mesh position={[w * 0.02, 0.015, 0.005]}>
              <planeGeometry args={[w * 0.21, 0.02]} />
              <meshBasicMaterial color="#FAF8F5" transparent opacity={0.55} />
            </mesh>
            <mesh position={[-w * 0.01, -0.028, 0.005]}>
              <planeGeometry args={[w * 0.15, 0.014]} />
              <meshBasicMaterial
                color="#D0FF35"
                transparent
                opacity={idx === 1 ? 0.85 : 0.28}
              />
            </mesh>
          </group>
        ))}
      </group>
    );
  }

  // Enterprise Platform: crisp analytics bars + metric summary blocks
  return (
    <group position={[0, 0, frontZ]}>
      {/* Top chrome header */}
      <mesh position={[0, h * 0.37, 0]}>
        <planeGeometry args={[w * 0.86, 0.075]} />
        <meshBasicMaterial color="#1A1A1A" transparent opacity={0.9} />
      </mesh>
      <mesh position={[-w * 0.28, h * 0.37, 0.005]}>
        <planeGeometry args={[w * 0.22, 0.022]} />
        <meshBasicMaterial color="#FAF8F5" transparent opacity={0.75} />
      </mesh>
      <mesh position={[w * 0.34, h * 0.37, 0.005]}>
        <planeGeometry args={[0.04, 0.04]} />
        <meshBasicMaterial color="#D0FF35" />
      </mesh>

      {/* Top KPI strip cards */}
      {[-0.27, 0.0, 0.27].map((rx, idx) => (
        <group key={idx} position={[w * rx, h * 0.13, 0]}>
          <mesh>
            <planeGeometry args={[w * 0.24, h * 0.22]} />
            <meshBasicMaterial color="#171717" transparent opacity={0.92} />
          </mesh>
          <mesh position={[-w * 0.04, h * 0.035, 0.005]}>
            <planeGeometry args={[w * 0.11, 0.022]} />
            <meshBasicMaterial
              color={idx === 2 ? "#D0FF35" : "#FAF8F5"}
              transparent
              opacity={idx === 2 ? 0.9 : 0.45}
            />
          </mesh>
          <mesh position={[0, -h * 0.045, 0.005]}>
            <planeGeometry args={[w * 0.16, 0.015]} />
            <meshBasicMaterial color="#FAF8F5" transparent opacity={0.22} />
          </mesh>
        </group>
      ))}

      {/* Structured analytics bar chart container */}
      <mesh position={[0, -h * 0.22, 0]}>
        <planeGeometry args={[w * 0.82, h * 0.32]} />
        <meshBasicMaterial color="#151515" transparent opacity={0.92} />
      </mesh>
      {[0.14, 0.22, 0.17, 0.27, 0.21, 0.25].map((barH, idx) => {
        const x = -w * 0.29 + idx * (w * 0.115);
        const y = -h * 0.34 + barH * 0.5;
        return (
          <mesh key={idx} position={[x, y, 0.006]}>
            <planeGeometry args={[w * 0.055, barH]} />
            <meshBasicMaterial
              color={idx === 3 || idx === 5 ? "#D0FF35" : "#FAF8F5"}
              transparent
              opacity={idx === 3 ? 0.92 : idx === 5 ? 0.65 : 0.28}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function InterfaceGalleryScene({
  pointerRef,
  reducedMotion,
}: InterfaceGallerySceneProps) {
  const galleryRootRef = useRef<THREE.Group>(null);
  const panelRefs = useRef<(THREE.Group | null)[]>([]);
  const elapsedRef = useRef(0);

  const panelEdges = useMemo(
    () =>
      GALLERY_PANELS.map(
        (panel) => new THREE.EdgesGeometry(new THREE.BoxGeometry(...panel.size))
      ),
    []
  );

  useEffect(() => {
    return () => {
      panelEdges.forEach((edge) => edge.dispose());
    };
  }, [panelEdges]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!reducedMotion) {
      elapsedRef.current += dt;
    }
    const t = elapsedRef.current;

    if (galleryRootRef.current) {
      const targetRotY = -0.14 + pointerRef.current.x * 0.22;
      const targetRotX = 0.04 + pointerRef.current.y * 0.14;
      galleryRootRef.current.rotation.y +=
        (targetRotY - galleryRootRef.current.rotation.y) * 0.06;
      galleryRootRef.current.rotation.x +=
        (targetRotX - galleryRootRef.current.rotation.x) * 0.06;
    }

    panelRefs.current.forEach((panelGroup, idx) => {
      if (!panelGroup) return;
      const spec = GALLERY_PANELS[idx];
      const floatY = reducedMotion
        ? 0
        : Math.sin(t * spec.floatSpeed + spec.floatPhase) * 0.055;
      const parallaxX = pointerRef.current.x * spec.parallaxDepth;
      const parallaxY = pointerRef.current.y * (spec.parallaxDepth * 0.65);

      const targetX = spec.position[0] + parallaxX;
      const targetY = spec.position[1] + floatY + parallaxY;

      panelGroup.position.x += (targetX - panelGroup.position.x) * 0.08;
      panelGroup.position.y += (targetY - panelGroup.position.y) * 0.08;

      if (!reducedMotion) {
        panelGroup.rotation.y =
          spec.rotation[1] +
          Math.sin(t * 0.45 + spec.floatPhase) * 0.035 +
          pointerRef.current.x * 0.06;
      }
    });
  });

  return (
    <group ref={galleryRootRef} scale={0.82}>
      <ambientLight intensity={0.65} />
      <directionalLight position={[3.2, 3.6, 4.2]} intensity={1.6} color="#FAF8F5" />
      <pointLight position={[1.4, 1.2, 2.8]} intensity={14} color="#D0FF35" distance={7.5} />
      <pointLight position={[-2.2, -1.0, 2.0]} intensity={6} color="#FAF8F5" distance={6.5} />

      {GALLERY_PANELS.map((spec, idx) => (
        <group
          key={spec.id}
          ref={(el) => {
            panelRefs.current[idx] = el;
          }}
          position={spec.position}
          rotation={spec.rotation}
        >
          {/* Glass-like interface slab */}
          <mesh>
            <boxGeometry args={spec.size} />
            <meshPhysicalMaterial
              color={spec.isPrimary ? "#13160E" : "#101010"}
              metalness={0.35}
              roughness={0.18}
              clearcoat={0.9}
              clearcoatRoughness={0.15}
              transparent
              opacity={spec.isPrimary ? 0.9 : 0.82}
            />
          </mesh>

          {/* Subtle glowing edge highlight */}
          <lineSegments geometry={panelEdges[idx]}>
            <lineBasicMaterial
              color={spec.isPrimary ? "#D0FF35" : "#FAF8F5"}
              transparent
              opacity={spec.isPrimary ? 0.72 : 0.24}
            />
          </lineSegments>

          {/* Backplate neon rim accent on primary AI interface panel */}
          {spec.isPrimary && (
            <mesh position={[0, spec.size[1] * 0.5 + 0.008, 0]}>
              <boxGeometry args={[spec.size[0] * 0.42, 0.014, 0.018]} />
              <meshBasicMaterial color="#D0FF35" />
            </mesh>
          )}

          {/* Crisp UI layout relief details */}
          <PanelInterfaceDetails spec={spec} />
        </group>
      ))}
    </group>
  );
}

export function ProjectsHeroModules() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const shouldReduceMotion = Boolean(useReducedMotion());
  const isMounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const supportsWebGL = useSyncExternalStore(
    subscribeNoop,
    detectWebGLSupport,
    () => false
  );
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current.x = Math.max(-1, Math.min(1, nx));
    pointerRef.current.y = Math.max(-1, Math.min(1, ny));
  };

  const handleMouseLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  const showCanvas = isMounted && supportsWebGL;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[300px] sm:h-[360px] lg:h-[420px] rounded-3xl overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle focused gallery backdrop glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 55% 50%, rgba(208, 255, 53, 0.1) 0%, rgba(250, 248, 245, 0.02) 45%, transparent 72%)",
        }}
      />

      {showCanvas ? (
        <Canvas
          camera={{ position: [0, 0.05, 5.4], fov: 38 }}
          dpr={[1, 1.75]}
          frameloop={isVisible ? "always" : "never"}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
          className="w-full h-full"
        >
          <InterfaceGalleryScene
            pointerRef={pointerRef}
            reducedMotion={shouldReduceMotion}
          />
        </Canvas>
      ) : (
        /* Clean minimal layered glass interface SVG fallback */
        <svg
          viewBox="0 0 440 340"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Back SaaS panel */}
          <rect
            x="48"
            y="48"
            width="210"
            height="142"
            rx="12"
            fill="#101010"
            fillOpacity="0.88"
            stroke="#FAF8F5"
            strokeOpacity="0.22"
          />
          <rect x="64" y="64" width="60" height="8" rx="3" fill="#D0FF35" fillOpacity="0.75" />

          {/* Center AI Systems glass panel */}
          <rect
            x="114"
            y="96"
            width="224"
            height="152"
            rx="12"
            fill="#13160E"
            fillOpacity="0.94"
            stroke="#D0FF35"
            strokeOpacity="0.75"
            strokeWidth="1.4"
          />
          <rect x="132" y="114" width="78" height="8" rx="3" fill="#D0FF35" />
          <rect x="132" y="138" width="84" height="90" rx="6" fill="#181A14" />
          <rect x="228" y="138" width="90" height="24" rx="5" fill="#1B1B1B" />
          <rect x="228" y="170" width="90" height="24" rx="5" fill="#202811" stroke="#D0FF35" strokeOpacity="0.5" />
          <rect x="228" y="202" width="90" height="24" rx="5" fill="#1B1B1B" />

          {/* Front Enterprise panel */}
          <rect
            x="196"
            y="168"
            width="196"
            height="128"
            rx="12"
            fill="#0F0F0F"
            fillOpacity="0.94"
            stroke="#FAF8F5"
            strokeOpacity="0.28"
          />
          <rect x="216" y="186" width="64" height="7" rx="3" fill="#FAF8F5" fillOpacity="0.7" />
          <rect x="216" y="248" width="22" height="30" rx="3" fill="#FAF8F5" fillOpacity="0.28" />
          <rect x="248" y="236" width="22" height="42" rx="3" fill="#FAF8F5" fillOpacity="0.28" />
          <rect x="280" y="220" width="22" height="58" rx="3" fill="#D0FF35" fillOpacity="0.9" />
          <rect x="312" y="230" width="22" height="48" rx="3" fill="#D0FF35" fillOpacity="0.6" />
        </svg>
      )}
    </div>
  );
}
