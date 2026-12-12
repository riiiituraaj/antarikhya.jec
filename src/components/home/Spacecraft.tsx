"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Satellite } from "lucide-react";
import SceneBoundary from "@/components/three/SceneBoundary";

const SatelliteView = dynamic(() => import("./SatelliteView"), {
  ssr: false,
  loading: () => (
    <div className="satellite-icon">
      <Satellite size={95} strokeWidth={0.8} />
    </div>
  ),
});
export default function Spacecraft() {
  const frame = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!frame.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px" },
    );
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);
  const fallback = (
    <div className="satellite-icon">
      <Satellite
        size={95}
        strokeWidth={0.8}
        aria-label="Satellite illustration"
      />
    </div>
  );
  return (
    <div className="spacecraft" ref={frame}>
      {visible ? (
        <SceneBoundary fallback={fallback}>
          <SatelliteView />
        </SceneBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
