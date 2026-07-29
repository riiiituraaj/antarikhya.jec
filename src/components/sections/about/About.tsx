"use client";

import AboutContent from "./AboutContent";
import AboutImage from "./AboutImage";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-40 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-8 grid lg:grid-cols-2 gap-24">
        <AboutContent />
        <AboutImage />
      </div>
    </section>
  );
}