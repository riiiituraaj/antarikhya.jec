"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import SceneBoundary from "@/components/three/SceneBoundary";

export function LunarSurface({
  radius = 1,
  compact = false,
}: {
  radius?: number;
  compact?: boolean;
}) {
  const source = useLoader(
    THREE.TextureLoader,
    compact ? "/textures/moon/moon_2k.webp" : "/textures/moon/moon_4k.webp",
  );
  const gl = useThree((state) => state.gl);
  const map = useMemo(() => {
    const texture = source.clone();
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(4, gl.capabilities.getMaxAnisotropy());
    texture.needsUpdate = true;
    return texture;
  }, [source, gl]);
  useEffect(() => () => map.dispose(), [map]);
  return (
    <>
      <sphereGeometry args={[radius, 96, 96]} />
      <meshStandardMaterial map={map} roughness={0.97} metalness={0} />
    </>
  );
}

type ShotProps = {
  progress: { current: number };
  redrawRef: { current: (() => void) | null };
};

function LunarShot({ progress, redrawRef }: ShotProps) {
  const mesh = useRef<THREE.Mesh>(null);
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    redrawRef.current = invalidate;
    invalidate();
    return () => {
      redrawRef.current = null;
    };
  }, [invalidate, redrawRef]);
  useFrame(() => {
    if (mesh.current)
      mesh.current.rotation.set(
        0.035 + progress.current * 0.09,
        -1.48 + progress.current * 1.25,
        -0.13,
      );
  });
  return (
    <mesh ref={mesh}>
      <LunarSurface />
    </mesh>
  );
}

export default function LunarScene(props: ShotProps) {
  return (
    <SceneBoundary>
      <Canvas
        orthographic
        camera={{
          position: [0, 0, 4],
          left: -1.0075,
          right: 1.0075,
          top: 1.0075,
          bottom: -1.0075,
          near: 0.1,
          far: 10,
        }}
        resize={{ debounce: 0 }}
        frameloop="demand"
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
          toneMapping: THREE.NoToneMapping,
        }}
      >
        <ambientLight intensity={0.075} />
        <directionalLight
          position={[-3.7, 2.1, 3.5]}
          intensity={3.05}
          color="#fffdf8"
        />
        <Suspense fallback={null}>
          <LunarShot {...props} />
        </Suspense>
      </Canvas>
    </SceneBoundary>
  );
}
