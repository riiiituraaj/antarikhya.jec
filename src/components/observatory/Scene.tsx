"use client";

import CameraRig from "./CameraRig";
import Lights from "./Lights";
import EnvironmentMap from "./EnvironmentMap";

import Galaxy from "./Galaxy";
import Stars from "./Stars";
import ShootingStars from "./ShootingStars";
import Earth from "./Earth";
import Clouds from "./Clouds";
import Atmosphere from "./Atmosphere";
import Moon from "./Moon";
import PostProcessing from "./PostProcessing";
import Saturn from "./Saturn";
import BlackHole from "./BlackHole";
import Nebula from "./Nebula";
import FloatingDust from "./FloatingDust";
import ExplorerControls from "./camera/ExplorerControls";
import EarthExplorer from "./celestial/Eaarth/EarthExplorer";

export default function Scene() {
  return (
    <>
      <Lights />
      <EnvironmentMap />
      <CameraRig />
      <EarthExplorer />
      <ExplorerControls />
      <Galaxy />
      <Stars />
      <FloatingDust />
      <ShootingStars />


     
      <Earth position={[-1.2, 0.25, 0]} />
      <Moon />
      <Saturn />
      <BlackHole />
      <PostProcessing />

    </>
  );
}