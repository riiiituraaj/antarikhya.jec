"use client";

import { Suspense, useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";

import { SaturnGlobe } from "@/components/observatory/Scene";
import { LunarSurface } from "@/components/journey/LunarScene";
import SceneBoundary from "@/components/three/SceneBoundary";
import BlackHole from "@/components/observatory/BlackHole";
import { earthFragment, plateVertex } from "./celestialShaders";

export type Shot = "earth" | "moon" | "saturn" | "horizon";
export type Motion = { phase: number; pointer: number; draw?: () => void };
type Props = {
  shot: Shot;
  motion: RefObject<Motion>;
  onDraw: (draw?: () => void) => void;
  onReady: (shot: Shot | null) => void;
};

function EarthPlate({
  material,
}: {
  material: RefObject<THREE.ShaderMaterial | null>;
}) {
  const [dayMap, nightMap, cloudMap] = useLoader(THREE.TextureLoader, [
    "/textures/earth/earth_day_2k.webp",
    "/textures/earth/earth_night_2k.webp",
    "/textures/earth/clouds_2k.webp",
  ]);
  const uniforms = useMemo(
    () => ({
      phase: { value: 0 },
      dayMap: { value: dayMap },
      nightMap: { value: nightMap },
      cloudMap: { value: cloudMap },
    }),
    [dayMap, nightMap, cloudMap],
  );
  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={plateVertex}
        fragmentShader={earthFragment}
        uniforms={uniforms}
        transparent
        toneMapped={false}
      />
    </mesh>
  );
}

/** Only compare consecutive interactive frames. An idle demand canvas has arbitrarily long gaps. */
function AdaptiveResolution() {
  const setDpr = useThree((state) => state.setDpr);
  const samples = useRef({ count: 0, total: 0 });
  useFrame(({ gl }, delta) => {
    const window = samples.current;
    if (delta <= 0 || delta > 0.12) {
      window.count = 0;
      window.total = 0;
      return;
    }
    window.count++;
    window.total += delta;
    if (window.count === 20) {
      if (window.total / window.count > 0.026 && gl.getPixelRatio() > 0.72) {
        setDpr(Math.max(0.72, gl.getPixelRatio() * 0.8));
      }
      window.count = 0;
      window.total = 0;
    }
  });
  return null;
}

function Exposure({ shot, motion, onReady, onDraw }: Props) {
  const group = useRef<THREE.Group>(null);
  const invalidate = useThree((s) => s.invalidate);
  const gl = useThree((s) => s.gl);
  const material = useRef<THREE.ShaderMaterial>(null);
  const painted = useRef<Shot | null>(null);
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = () => {
      painted.current = null;
      onReady(null);
    };
    onDraw(invalidate);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", invalidateOnRestore);
    function invalidateOnRestore() {
      invalidate();
    }
    invalidate();
    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", invalidateOnRestore);
      onDraw();
    };
  }, [gl, invalidate, onDraw, onReady]);
  useFrame(() => {
    const phase = motion.current.phase + motion.current.pointer * 0.04;
    if (material.current) material.current.uniforms.phase.value = phase;
    if (group.current)
      group.current.rotation.y =
        (shot === "moon" ? -1.48 : -0.1) + phase * 0.42;
    if (painted.current !== shot) {
      painted.current = shot;
      onReady(shot);
    }
  });
  if (shot === "earth") return <EarthPlate material={material} />;
  if (shot === "horizon")
    return <BlackHole material={material} distant={false} />;
  return (
    <group ref={group}>
      {shot === "moon" ? (
        <mesh scale={0.72} rotation={[0.035, 0, -0.13]}>
          <LunarSurface compact />
        </mesh>
      ) : (
        <group scale={0.595}>
          <SaturnGlobe />
        </group>
      )}
    </group>
  );
}

export default function JourneyCanvas(props: Props) {
  return (
    <SceneBoundary>
      <Canvas
        orthographic
        camera={{
          left: -1,
          right: 1,
          top: 1,
          bottom: -1,
          position: [0, 0, 4],
          near: 0.1,
          far: 10,
        }}
        frameloop="demand"
        dpr={[1, 1.35]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
          toneMapping: THREE.NoToneMapping,
        }}
      >
        <AdaptiveResolution />
        <ambientLight intensity={0.13} />
        <directionalLight
          position={[-3.6, 2.2, 3.6]}
          intensity={2.9}
          color="#fff6e9"
        />
        <Suspense fallback={null}>
          <Exposure key={props.shot} {...props} />
        </Suspense>
      </Canvas>
    </SceneBoundary>
  );
}
