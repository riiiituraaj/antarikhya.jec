"use client";

import { Environment } from "@react-three/drei";

export default function EnvironmentMap() {
  return (
    <Environment
      files="/hdri/space.hdr"
      background={false}
    />
  );
}