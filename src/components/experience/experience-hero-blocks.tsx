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

interface PointerTarget {
  x: number;
  y: number;
}

interface BlockSpec {
  id: string;
  position: [number, number, number];
  size: [number, number, number];
  phase: number;
  accent: boolean;
}

const ASCENDING_BLOCKS: BlockSpec[] = [
  { id: "step-1", position: [-1.55, -0.78, -0.25], size: [0.64, 0.72, 0.64], phase: 0.0, accent: false },
  { id: "step-2", position: [-0.62, -0.32, 0.08], size: [0.7, 1.22, 0.7], phase: 1.1, accent: false },
  { id: "step-3", position: [0.32, 0.16, -0.08], size: [0.76, 1.76, 0.76], phase: 2.2, accent: false },
  { id: "step-4", position: [1.26, 0.68, 0.2], size: [0.82, 2.35, 0.82], phase: 3.3, accent: true },
];

function SteppedBlock({
  spec,
  elapsedRef,
}: {
  spec: BlockSpec;
  elapsedRef: React.RefObject<number>;
}) {
  const meshRef = useRef<THREE.Group>(null);

  const edgesGeometry = useMemo(() => {
    const box = new THREE.BoxGeometry(spec.size[0], spec.size[1], spec.size[2]);
    return new THREE.EdgesGeometry(box);
  }, [spec.size]);

  useEffect(() => {
    return () => {
      edgesGeometry.dispose();
    };
  }, [edgesGeometry]);

  useFrame(() => {
    const t = elapsedRef.current;
    if (meshRef.current) {
      meshRef.current.position.y = spec.position[1] + Math.sin(t * 1.1 + spec.phase) * 0.08;
    }
  });

  return (
    <group ref={meshRef} position={spec.position}>
      {/* Translucent Architectural Core */}
      <mesh>
        <boxGeometry args={spec.size} />
        <meshBasicMaterial
          color={spec.accent ? "#D0FF35" : "#181818"}
          transparent
          opacity={spec.accent ? 0.12 : 0.72}
        />
      </mesh>

      {/* Crisp Wireframe Edge Highlight */}
      <lineSegments geometry={edgesGeometry}>
        <lineBasicMaterial
          color={spec.accent ? "#D0FF35" : "#FAF8F5"}
          transparent
          opacity={spec.accent ? 0.75 : 0.28}
        />
      </lineSegments>
    </group>
  );
}

function AscendingBlocksRig({
  pointerTargetRef,
}: {
  pointerTargetRef: React.RefObject<PointerTarget>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    elapsedRef.current += delta;
    const t = elapsedRef.current;
    const target = pointerTargetRef.current;

    if (groupRef.current) {
      const targetRotY = -0.35 + target.x * 0.28 + Math.sin(t * 0.25) * 0.06;
      const targetRotX = 0.18 - target.y * 0.18;
      groupRef.current.rotation.y +=
        (targetRotY - groupRef.current.rotation.y) * Math.min(1, delta * 3.0);
      groupRef.current.rotation.x +=
        (targetRotX - groupRef.current.rotation.x) * Math.min(1, delta * 3.0);
    }
  });

  return (
    <group ref={groupRef} rotation={[0.18, -0.35, 0]}>
      {ASCENDING_BLOCKS.map((spec) => (
        <SteppedBlock key={spec.id} spec={spec} elapsedRef={elapsedRef} />
      ))}
    </group>
  );
}

function StaticBlocksFallback() {
  return (
    <svg viewBox="0 0 320 260" aria-hidden="true" className="h-full w-full opacity-30">
      <rect x="44" y="168" width="42" height="58" rx="4" fill="none" stroke="#FAF8F5" strokeWidth="1.2" />
      <rect x="104" y="132" width="46" height="94" rx="4" fill="none" stroke="#FAF8F5" strokeWidth="1.2" />
      <rect x="168" y="92" width="50" height="134" rx="4" fill="none" stroke="#FAF8F5" strokeWidth="1.2" />
      <rect x="236" y="42" width="54" height="184" rx="4" fill="rgba(208,255,55,0.08)" stroke="#D0FF35" strokeWidth="1.5" />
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

export function ExperienceHeroBlocks() {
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
      className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[54%] lg:w-[46%] overflow-hidden opacity-90"
    >
      <div
        className="h-full w-full"
        style={{
          maskImage: "radial-gradient(circle at 52% 46%, black 45%, transparent 88%)",
          WebkitMaskImage: "radial-gradient(circle at 52% 46%, black 45%, transparent 88%)",
        }}
      >
        {active ? (
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.12, 7.6], fov: 40 }}
            gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
          >
            <AscendingBlocksRig pointerTargetRef={pointerTargetRef} />
          </Canvas>
        ) : (
          <div className="flex h-full w-full items-center justify-center p-8">
            <StaticBlocksFallback />
          </div>
        )}
      </div>
    </div>
  );
}
