"use client";

import SectionTitle from "@/components/common/SectionTitle";
import AboutCards from "./AboutCards";

export default function AboutContent() {
  return (
    <div className="relative z-10">

      <SectionTitle
        eyebrow="ABOUT ANTARIKHYA"
        title="Exploring Beyond Our Horizons."
        description="
Antarikhya is the official Space Forum of Jorhat Engineering College.
We bring together students passionate about astronomy, astrophysics,
space technology, engineering and scientific exploration. Through
research, workshops, observation nights and innovation, we inspire
future scientists and explorers.
"
      />

      <AboutCards />

    </div>
  );
}