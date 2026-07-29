import CameraRig from "./CameraRig";
import Clouds from "./Clouds";
import Earth from "./Earth";
import Lights from "./Lights";
import OrbitRing from "./OrbitRing";
import Stars from "./Stars";

export default function Scene() {
  return (
    <>
      <CameraRig />

      <Lights />

      <Stars />

      <OrbitRing />

      <Earth />

      <Clouds />
    </>
  );
}