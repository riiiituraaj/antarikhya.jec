"use client";

import SectionTitle from "@/components/common/SectionTitle";
import TimelineLine from "./TimelineLine";

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="
      relative
      overflow-hidden
      py-44
      "
    >
      <div className="mx-auto max-w-[1600px] px-8">

        <SectionTitle
          eyebrow="OUR JOURNEY"
          title="From Curiosity to Cosmos."
          description="Every milestone has brought Antarikhya closer to creating a vibrant community of astronomers, innovators and explorers."
        />

        <TimelineLine />

      </div>
    </section>
  );
}