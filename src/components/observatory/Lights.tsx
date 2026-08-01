"use client";

export default function Lights() {
  return (
    <>
      <ambientLight intensity={0.05} />

      <directionalLight
       position={[15, 5, 10]}
        intensity={3.2}
        color="#fff8e5"
      />

      <pointLight
        position={[-20, 0, -20]}
        intensity={0.15}
        color="#6fa8ff"
      />
    </>
  );
}