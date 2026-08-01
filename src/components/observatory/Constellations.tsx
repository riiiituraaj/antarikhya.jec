"use client";

import { Line } from "@react-three/drei";
import { Text } from "@react-three/drei";
import { Float } from "@react-three/drei";

const ORION = [
  [-12, 8, -40],
  [-9, 4, -40],
  [-7, 0, -40],
  [-5, -3, -40],
  [-2, -6, -40],
  [2, -1, -40],
  [5, 4, -40],
] as const;

export default function Constellations() {
  return (
    <group>
      {/* Orion */}

      <Line
        points={ORION}
        color="#67e8f9"
        lineWidth={1.5}
      />

      {ORION.map((point, index) => (
        <Float
          key={index}
          speed={2}
          rotationIntensity={0.2}
          floatIntensity={0.3}
        >
          <mesh position={point}>
            <sphereGeometry args={[0.12, 16, 16]} />

            <meshBasicMaterial
              color="#ffffff"
            />
          </mesh>
        </Float>
      ))}

      <Text
        position={[-4, 10, -40]}
        fontSize={0.8}
        color="#7dd3fc"
        anchorX="center"
        anchorY="middle"
      >
        ORION
      </Text>
    </group>
  );
}