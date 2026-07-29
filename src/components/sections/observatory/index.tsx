"use client";

import SectionTitle from "@/components/common/SectionTitle";
import HeroDisplay from "./HeroDisplay";
import InfoCards from "./InfoCards";
import ObservatoryCTA from "./ObservatoryCTA";
import ObservatoryBackground from "./ObservatoryBackground";

export default function Observatory() {
  return (
    <section
      id="observatory"
      className="relative overflow-hidden py-40"
    >
      <ObservatoryBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="OBSERVATORY"
          title="Explore the Universe From Jorhat."
          description="A digital gateway to the night sky featuring celestial events, observation sessions and interactive astronomy."
        />

        <HeroDisplay />

        <InfoCards />

        <ObservatoryCTA />
      </div>
    </section>
  );
}