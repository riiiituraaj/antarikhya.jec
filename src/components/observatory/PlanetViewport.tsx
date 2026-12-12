"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Minus, Plus, RotateCcw, RotateCw } from "lucide-react";
import SceneBoundary from "@/components/three/SceneBoundary";
import Scene, { type Body, type Target } from "./Scene";

function Ready({ onReady }: { onReady: (value: boolean) => void }) {
  useEffect(() => {
    onReady(true);
  }, [onReady]);
  return null;
}

export default function PlanetViewport({
  target,
  full = false,
  onSelect,
}: {
  target: Target;
  full?: boolean;
  onSelect?: (body: Body) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [angle, setAngle] = useState(0);
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "180px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const fallback = (
    <div
      className={`planet-poster planet-poster--${target}`}
      role="img"
      aria-label={`Static view of ${target === "overview" ? "Earth, the Moon and Saturn" : target}`}
    />
  );
  return (
    <div ref={ref} className="planet-viewport">
      {visible ? (
        <SceneBoundary fallback={fallback}>
          {!ready && fallback}
          <Canvas
            key={target === "overview" ? "wide" : "close"}
            frameloop="demand"
            dpr={[1, 1.35]}
            camera={{
              position: [0, 0, target === "overview" ? 6.9 : 3.9],
              fov: 42,
              near: 0.1,
              far: 400,
            }}
            gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
            fallback={null}
          >
            <Suspense fallback={null}>
              <Scene target={target} angle={angle} zoom={zoom} full={full} onSelect={onSelect} />
              <Ready onReady={setReady} />
            </Suspense>
          </Canvas>
          <div className="planet-controls">
            <span>Drag to orbit</span>
            <button aria-label="Rotate left" onClick={() => setAngle((a) => a - 0.3)}>
              <RotateCcw size={15} />
            </button>
            <button aria-label="Rotate right" onClick={() => setAngle((a) => a + 0.3)}>
              <RotateCw size={15} />
            </button>
            {full && (
              <>
                <button
                  aria-label="Zoom out"
                  disabled={zoom <= 0.7}
                  onClick={() => setZoom((z) => Math.max(0.7, z - 0.15))}
                >
                  <Minus size={15} />
                </button>
                <button
                  aria-label="Zoom in"
                  disabled={zoom >= 1.75}
                  onClick={() => setZoom((z) => Math.min(1.75, z + 0.15))}
                >
                  <Plus size={15} />
                </button>
              </>
            )}
          </div>
        </SceneBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
