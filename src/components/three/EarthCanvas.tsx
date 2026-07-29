"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import Loader from "./Loader";
import Scene from "./Scene";

export default function EarthCanvas() {
  return (
    <div className="h-[760px] w-[760px]">
      <Canvas
        shadows
        camera={{
        position: [0, 0, 5],
        fov: 42,
      }}
      >
        <Suspense fallback={<Loader />}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}