"use client";

import { useEffect, useMemo } from "react";
import { useLoader, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { LunarSurface } from "@/components/journey/LunarScene";
import { earthHotspots } from "@/lib/earthHotspots";
import EarthHotspot from "./celestial/Eaarth/EarthHotspot";
import EarthMaterial from "./EarthMaterial";
import BlackHole from "./BlackHole";
import Stars from "./Stars";

export type Body = "moon" | "earth" | "saturn";
export type Target = Body | "overview";

function useMaps(paths: string[], dataIndex = -1) {
  const originals = useLoader(THREE.TextureLoader, paths);
  const maps = useMemo(
    () =>
      originals.map((original, index) => {
        const map = original.clone();
        map.colorSpace = index === dataIndex ? THREE.NoColorSpace : THREE.SRGBColorSpace;
        map.needsUpdate = true;
        return map;
      }),
    [originals, dataIndex],
  );
  useEffect(() => () => maps.forEach((map) => map.dispose()), [maps]);
  return maps;
}

function EarthGlobe({ landmarks }: { landmarks: boolean }) {
  const [day, night, normal, clouds] = useMaps(
    ["earth_day", "earth_night", "earth_normal", "clouds"].map(
      (name) => `/textures/earth/${name}_2k.webp`,
    ),
    2,
  );
  return (
    <>
      <mesh>
        <sphereGeometry args={[1, 96, 64]} />
        <EarthMaterial dayMap={day} nightMap={night} normalMap={normal} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.008, 80, 56]} />
        <meshStandardMaterial alphaMap={clouds} transparent opacity={0.52} depthWrite={false} />
      </mesh>
      {landmarks && (
        <group scale={0.5}>
          {earthHotspots.map((spot) => (
            <EarthHotspot key={spot.id} {...spot} />
          ))}
        </group>
      )}
    </>
  );
}

export function SaturnGlobe() {
  const [surface, rings] = useMaps([
    "/textures/saturn/saturn_2k.webp",
    "/textures/saturn/saturn_ring_2k.webp",
  ]);
  const ring = useMemo(() => {
    const geometry = new THREE.RingGeometry(1.25, 2.15, 128, 2);
    const vertices = geometry.attributes.position;
    for (let i = 0; i < vertices.count; i++)
      geometry.attributes.uv.setXY(
        i,
        (Math.hypot(vertices.getX(i), vertices.getY(i)) - 1.25) / 0.9,
        0.5,
      );
    return geometry;
  }, []);
  useEffect(() => () => ring.dispose(), [ring]);
  return (
    <group rotation={[0.38, 0, -0.28]} scale={0.76}>
      <mesh>
        <sphereGeometry args={[1, 96, 64]} />
        <meshStandardMaterial map={surface} roughness={0.98} />
      </mesh>
      <mesh geometry={ring} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial
          map={rings}
          transparent
          side={THREE.DoubleSide}
          depthWrite={false}
          roughness={1}
        />
      </mesh>
    </group>
  );
}

type Props = {
  target: Target;
  angle: number;
  zoom: number;
  full: boolean;
  onSelect?: (body: Body) => void;
};
export default function Scene({ target, angle, zoom, full, onSelect }: Props) {
  const overview = target === "overview";
  const width = useThree((state) => state.viewport.width);
  const framingWidth = overview ? 5.8 : target === "saturn" ? 4.1 : 2.6;
  const scale = zoom * Math.min(1, width / framingWidth);
  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[-3.4, 3.2, 4]} intensity={3.1} color="#fffdf8" />
      {overview && (
        <>
          <Stars />
          <BlackHole />
        </>
      )}
      <group rotation={[0.02, angle, 0]} scale={scale}>
        {(overview || target === "earth") && (
          <group
            position={overview ? [-1.1, 0.12, 0] : [0, 0, 0]}
            onClick={(event) => {
              if (overview) {
                event.stopPropagation();
                onSelect?.("earth");
              }
            }}
          >
            <EarthGlobe landmarks={full && !overview} />
          </group>
        )}
        {(overview || target === "moon") && (
          <mesh
            scale={overview ? 0.36 : 1}
            rotation={[0.035, -1.48, -0.13]}
            position={overview ? [0.55, -0.4, 0.35] : [0, 0, 0]}
            onClick={(event) => {
              if (overview) {
                event.stopPropagation();
                onSelect?.("moon");
              }
            }}
          >
            <LunarSurface />
          </mesh>
        )}
        {(overview || target === "saturn") && (
          <group
            position={overview ? [1.7, 0.68, -1] : [0, 0, 0]}
            scale={overview ? 0.63 : 1}
            onClick={(event) => {
              if (overview) {
                event.stopPropagation();
                onSelect?.("saturn");
              }
            }}
          >
            <SaturnGlobe />
          </group>
        )}
      </group>
      <OrbitControls
        key={target}
        enablePan={false}
        enableZoom={full}
        minDistance={2.8}
        maxDistance={10}
        enableDamping={false}
      />
    </>
  );
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    }
