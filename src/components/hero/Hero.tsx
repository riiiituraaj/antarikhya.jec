"use client";

import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroEarthPlaceholder from "./HeroEarthPlaceholder";
import ScrollIndicator from "./ScrollIndicator";
import useHeroAnimation from "@/hooks/useHeroAnimation";

export default function Hero() {
  //useHeroAnimation();

  return (
    <section
    className="
    relative
    flex
    min-h-screen
    items-center
    overflow-hidden
    pt-28
    lg:grid-cols-[48%_52%]
  "
>
      <HeroBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-[1700px] grid-cols-1 items-center gap-10 px-8 lg:grid-cols-[42%_58%] xl:px-16">

        {/* Left */}

        <HeroContent />

        {/* Right */}

        <div className="relative flex justify-end">

          <HeroEarthPlaceholder />

        </div>

      </div>

      <ScrollIndicator />
    </section>
  );
}