"use client";

import SectionTitle from "@/components/common/SectionTitle";
import EventGrid from "./EventGrid";

export default function Events() {
  return (
    <section
      id="events"
      className="relative overflow-hidden py-44"
    >
      <div className="mx-auto max-w-[1600px] px-8">
        <SectionTitle
          eyebrow="FEATURED EVENTS"
          title="Experiences Beyond the Classroom."
          description="From science exhibitions and space talks to stargazing and quizzes, Antarikhya brings students together to learn and explore."
        />

        <EventGrid />
      </div>
    </section>
  );
}