"use client";

import { events } from "@/data/events";
import EventCard from "./EventCard";

export default function EventGrid() {
  return (
    <div className="mt-20 grid gap-8 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event.title} event={event} />
      ))}
    </div>
  );
}