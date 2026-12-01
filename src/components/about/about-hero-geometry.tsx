"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { useAnimationSettings } from "@/components/providers/animation-provider";
import { detectWebGLSupport, prefersReducedMotion } from "@/lib/webgl";

const Canvas = dynamic(() => import("@react-three/fiber").then((m) => m.Canvas), {
  ssr: false,
});

function seededUnit(seed: number): number {
  const v = Math.sin(seed * 19.31 + 47.17) * 43758.5453;
  return v - Math.floor(v);
}

interface PointerTarget {
  x: number;
  y: number;
}

function AbstractGeometryRig({
  pointerTargetRef,
}: {
  pointerTargetRef: React.RefObject<PointerTarget>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const elapsedRef = useRef(0);

  const particlePositions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r1 = seededUnit(i * 3 + 1);
      const r2 = seededUnit(i * 3 + 2);
      const r3 = seededUnit(i * 3 + 3);
      const radius = 2.0 + r1 * 2.6;
      const theta = r2 * Math.PI * 2;
      const phi = Math.acos(2 * r3 - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    elapsedRef.current += delta;
    const t = elapsedRef.current;
    const target = pointerTargetRef.current;

    if (groupRef.current) {
      const targetRotY = target.x * 0.45 + t * 0.14;
      const targetRotX = -target.y * 0.3 + Math.sin(t * 0.35) * 0.08;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * Math.min(1, delta * 3.2);
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * Math.min(1, delta * 3.2);
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.06 + target.x * 0.25;
      particlesRef.current.rotation.x = -target.y * 0.2;
    }
  });

  return (
    <group>
      <group ref={groupRef}>
        {/* Abstract Architectural Wireframe TorusKnot */}
        <mesh>
          <torusKnotGeometry args={[1.25, 0.34, 96, 16, 2, 3]} />
          <meshBasicMaterial color="#D0FF35" wireframe transparent opacity={0.22} />
        </mesh>
      </group>

      {/* Interactive Subtle Background Particle Cloud */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#D0FF35"
          size={0.045}
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

function StaticGeometricFallback() {
  return (
    <svg
      viewBox="0 0 320 320"
      aria-hidden="true"
      className="h-full w-full opacity-25"
    >
      <polygon points="160,84 222,160 160,236 98,160" fill="none" stroke="#D0FF35" strokeWidth="1" />
    </svg>
  );
}

function subscribeNoop() {
  return () => {};
}

function getWebGLSnapshot(): boolean {
  return !prefersReducedMotion() && detectWebGLSupport();
}

function getWebGLServerSnapshot(): boolean {
  return false;
}

export function AboutHeroGeometry() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerTargetRef = useRef<PointerTarget>({ x: 0, y: 0 });
  const { shouldReduceMotion, ambientMotionPaused } = useAnimationSettings();
  const [isVisible, setIsVisible] = useState(true);
  const canRenderWebGL = useSyncExternalStore(
    subscribeNoop,
    getWebGLSnapshot,
    getWebGLServerSnapshot
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "120px" }
    );
    io.observe(el);

    const handleWindowMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTargetRef.current = { x: nx, y: ny };
    };

    window.addEventListener("pointermove", handleWindowMove, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", handleWindowMove);
    };
  }, []);

  const active = canRenderWebGL && !shouldReduceMotion && !ambientMotionPaused && isVisible;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[58%] lg:w-[48%] overflow-hidden opacity-85"
    >
      <div
        className="h-full w-full"
        style={{
          maskImage: "radial-gradient(circle at 60% 50%, black 30%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(circle at 60% 50%, black 30%, transparent 78%)",
        }}
      >
        {active ? (
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 6.2], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
          >
            <AbstractGeometryRig pointerTargetRef={pointerTargetRef} />
          </Canvas>
        ) : (
          <div className="flex h-full w-full items-center justify-center p-8">
            <StaticGeometricFallback />
          </div>
        )}
      </div>
    </div>
  );
}
