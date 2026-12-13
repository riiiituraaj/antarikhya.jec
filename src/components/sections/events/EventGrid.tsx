"use client";

import { events } from "@/data/events";
import EventCard from "./EventCard";

export default function EventGrid() {
  return (
    <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {events.map((event) => (
        <EventCard key={event.title} event={event} />
      ))}
    </div>
  );
}