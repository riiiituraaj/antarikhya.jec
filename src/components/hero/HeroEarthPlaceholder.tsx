"use client";

import EarthCanvas from "@/components/three/EarthCanvas";
import HeroHUD from "./HeroHUD";
import HeroGlow from "./HeroGlow";

export default function HeroEarthPlaceholder() {
  return (
  <div
    className="
    hero-earth
    relative
    flex
    h-[720px]
    w-[720px]
    items-center
    justify-center
    translate-x-40
    translate-y-16
  "
>
  <HeroGlow />
  <HeroHUD />

  <div className="relative z-20">
    <EarthCanvas />
  </div>
</div>
  );
}