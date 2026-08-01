"use client";

import { EffectComposer, Bloom } from "@react-three/postprocessing";

export default function PostProcessing() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={0.35}
        mipmapBlur
      />
    </EffectComposer>
  );
}