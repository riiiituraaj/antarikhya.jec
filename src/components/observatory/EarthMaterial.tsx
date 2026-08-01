"use client";

import * as THREE from "three";

type Props = {
  dayMap: THREE.Texture;
  nightMap: THREE.Texture;
  normalMap: THREE.Texture;
};

export default function EarthMaterial({
  dayMap,
  nightMap,
  normalMap,
}: Props) {
  return (
    <meshPhysicalMaterial
      map={dayMap}
      normalMap={normalMap}
      emissiveMap={nightMap}
      emissive={new THREE.Color("#ffffff")}
      emissiveIntensity={0.35}
      roughness={0.82}
      metalness={0.02}
      clearcoat={0.18}
      clearcoatRoughness={0.25}
      reflectivity={0.45}
      envMapIntensity={1.2}
    />
  );
}