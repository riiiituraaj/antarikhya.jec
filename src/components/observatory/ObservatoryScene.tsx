"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import Scene from "./Scene";
import PlanetHUD from "./ui/PlanetHUD";

export default function ObservatoryScene() {
  return (
    <div className="relative h-screen w-screen">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{
          position: [0, 1.5, 8],
          fov: 40,
          near: 0.1,
          far: 2000,
        }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
      >
        <color attach="background" args={["#02040a"]} />

        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      <PlanetHUD />
    </div>
  );
}