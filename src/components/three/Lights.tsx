import { Environment } from "@react-three/drei";

export default function Lights() {
  return (
    <>
      <ambientLight intensity={0.05} />

      <hemisphereLight
        color="#9ed8ff"
        groundColor="#02040A"
        intensity={0.45}
      />

      <directionalLight
        position={[8, 2, 6]}
        intensity={4.8}
        castShadow
      />

      <directionalLight
        position={[-5, -2, -3]}
        intensity={0.9}
      />

      <Environment preset="night" />
    </>
  );
}