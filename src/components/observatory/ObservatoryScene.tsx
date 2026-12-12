"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { earthHotspots } from "@/lib/earthHotspots";
import ForumMark from "../layout/ForumMark";
import { planetData } from "./ui/PlanetData";
import type { Target } from "./Scene";

const PlanetViewport = dynamic(() => import("./PlanetViewport"), { ssr: false });
const targets = ["overview", "moon", "earth", "saturn"] as const;

export default function ObservatoryScene({ initial = "overview" }: { initial?: Target }) {
  const [target, setTarget] = useState<Target>(initial);
  const selected = target === "overview" ? null : planetData[target];
  return (
    <div className="explorer-shell">
      <header className="explorer-header">
        <Link href="/#observatory">
          <ArrowLeft size={16} /> Back to the forum
        </Link>
        <span>
          <ForumMark /> Antarikhya
        </span>
      </header>
      <div className="explorer-layout">
        <div className="explorer-stage">
          <PlanetViewport key={target} target={target} full onSelect={setTarget} />
        </div>
        <div className="explorer-panel">
          <p className="section-kicker">Digital observatory</p>
          <h1 className="section-title">{selected ? selected.title : "Planetary explorer."}</h1>
          <p className="section-intro">
            {selected
              ? selected.subtitle
              : "Select a world to examine its surface, orbit it and explore the forum’s planetary data."}
          </p>
          <div className="filter-bar" role="group" aria-label="Choose a celestial body">
            {targets.map((item) => (
              <button key={item} aria-pressed={target === item} onClick={() => setTarget(item)}>
                {item === "overview" ? "Overview" : planetData[item].title}
              </button>
            ))}
          </div>
          {selected && (
            <dl className="planet-data">
              {selected.stats.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {target === "earth" && (
            <details className="earth-landmarks">
              <summary>Surface landmarks</summary>
              <ul>
                {earthHotspots.map((spot) => (
                  <li key={spot.id}>
                    {spot.title}
                    <small>
                      {spot.lat}°, {spot.lon}°
                    </small>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </div>
  );
}
