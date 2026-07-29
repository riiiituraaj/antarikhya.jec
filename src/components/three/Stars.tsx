import { Stars } from "@react-three/drei";

export default function StarField() {
  return (
    <Stars
      radius={300}
      depth={120}
      count={12000}
      factor={8}
      saturation={0}
      fade
      speed={0.2}
    />
  );
}