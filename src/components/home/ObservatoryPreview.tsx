"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { events } from "@/data/events";
import { planetData } from "@/components/observatory/ui/PlanetData";
import type { Body } from "@/components/observatory/Scene";

const PlanetViewport = dynamic(
  () => import("@/components/observatory/PlanetViewport"),
  {
    ssr: false,
  },
);
const views = [
  "Current sky",
  "Moon",
  "Planets",
  "Events",
  "Observation guide",
] as const;
type View = (typeof views)[number];
const notes = {
  moon: "Examine the lunar surface under a single directional light using the forum’s 4K lunar map.",
  earth:
    "Explore Earth’s daylight surface, night lights, clouds and oceans with the forum’s planetary maps.",
  saturn:
    "Orbit the banded planet and inspect its rings from different angles.",
};

export default function ObservatoryPreview() {
  const [view, setView] = useState<View>("Moon");
  const [body, setBody] = useState<Body>("moon");
  const stage = useRef<HTMLDivElement>(null);
  const [nearby, setNearby] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearby(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px" },
    );
    if (stage.current) observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);
  function choose(item: View) {
    setView(item);
    if (item === "Moon") setBody("moon");
    if (item === "Planets") setBody("earth");
  }
  return (
    <div className="observatory-experience">
      <div
        className="filter-bar"
        role="group"
        aria-label="Choose an observatory view"
      >
        {views.map((item) => (
          <button
            key={item}
            aria-pressed={view === item}
            onClick={() => choose(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="observatory-grid">
        <div className="preview-stage" ref={stage}>
          {nearby ? (
            <PlanetViewport target={body} key={body} />
          ) : (
            <Image
              src="/textures/moon/lunar-disc.webp"
              alt=""
              fill
              sizes="(max-width:760px) 80vw, 35vw"
              className="preview-placeholder"
            />
          )}
        </div>
        <div className="observatory-information" aria-live="polite">
          <p className="meta">
            {view === "Moon" || view === "Planets" ? "Planetary model" : view}
          </p>
          {(view === "Moon" || view === "Planets") && (
            <>
              <h3>{planetData[body].title}</h3>
              <p>{notes[body]}</p>
              <div
                className="body-options"
                role="group"
                aria-label="Select a model"
              >
                {(["moon", "earth", "saturn"] as const).map((item) => (
                  <button
                    key={item}
                    aria-pressed={body === item}
                    onClick={() => {
                      setBody(item);
                      setView(item === "moon" ? "Moon" : "Planets");
                    }}
                  >
                    {planetData[item].title}
                  </button>
                ))}
              </div>
            </>
          )}
          {view === "Events" && (
            <>
              <h3>Observe together</h3>
              <ul>
                {events.map((event) => (
                  <li key={event.title}>
                    <a
                      href={`mailto:antarikhya@jec.ac.in?subject=${encodeURIComponent(event.title)}`}
                    >
                      {event.title} <ArrowUpRight size={14} />
                    </a>
                    <small>
                      {event.date} · {event.category}
                    </small>
                  </li>
                ))}
              </ul>
            </>
          )}
          {view === "Observation guide" && (
            <>
              <h3>Start with the Moon</h3>
              <p>
                Choose a safe observing place, allow your eyes to adjust and use
                a dim red light to protect night vision.
              </p>
            </>
          )}
          {view === "Current sky" && (
            <>
              <h3>Sky conditions</h3>
              <p>
                The explorer uses local planetary maps. Live visibility and
                observing conditions are unavailable.
              </p>
            </>
          )}
          <a className="text-link" href={`/observatory?body=${body}`}>
            Enter the full explorer <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
