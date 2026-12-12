"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import type { Motion, Shot } from "./JourneyCanvas";

const JourneyCanvas = dynamic(() => import("./JourneyCanvas"), { ssr: false });
gsap.registerPlugin(ScrollTrigger);

const sequence: { id: string; shot: Shot | null }[] = [
  { id: "hero", shot: "earth" },
  { id: "about", shot: "earth" },
  { id: "timeline", shot: "moon" },
  { id: "events", shot: "saturn" },
  { id: "observatory", shot: null },
  { id: "gallery", shot: null },
  { id: "team", shot: null },
  { id: "horizon", shot: "horizon" },
  { id: "join", shot: null },
];
const clamp = gsap.utils.clamp(0, 1);

export default function SpaceEnvironment() {
  const stage = useRef<HTMLDivElement>(null);
  const motion = useRef<Motion>({ phase: 0, pointer: 0 });
  const registerDraw = useCallback((draw?: () => void) => {
    motion.current.draw = draw;
  }, []);
  const [shot, setShot] = useState<Shot>("earth");
  const [ready, setReady] = useState<Shot | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 761px)", () => {
      const settings = gsap.matchMedia();
      settings.add(
        {
          reduced: "(prefers-reduced-motion: reduce)",
          regular: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const reduced = !!context.conditions?.reduced;
          const connection = (
            navigator as Navigator & { connection?: { saveData?: boolean } }
          ).connection;
          const enableCanvas = !reduced && !connection?.saveData;
          setLive(enableCanvas);
          let bounds: {
            top: number;
            height: number;
            shot: Shot | null;
            id: string;
          }[] = [];
          let current: Shot | null = "earth";
          const measure = () => {
            bounds = sequence.flatMap(({ id, shot }) => {
              const rect = document.getElementById(id)?.getBoundingClientRect();
              return rect
                ? [
                    {
                      id,
                      shot,
                      top: rect.top + window.scrollY,
                      height: rect.height,
                    },
                  ]
                : [];
            });
          };
          const update = () => {
            if (document.hidden) return;
            const focal = window.scrollY + window.innerHeight * 0.49;
            const index = bounds.findLastIndex((s) => s.top <= focal);
            const chapter = bounds[index];
            if (!chapter) return;
            const local = clamp((focal - chapter.top) / chapter.height);
            if (current !== chapter.shot) {
              current = chapter.shot;
              if (current) {
                setReady(null);
                setShot(current);
              }
            }
            const fadeIn =
              index === 0 || bounds[index - 1]?.shot === current
                ? 1
                : clamp(local / 0.2);
            const fadeOut =
              bounds[index + 1]?.shot === current
                ? 1
                : clamp((1 - local) / 0.28);
            element.style.opacity = String(
              current ? Math.min(fadeIn, fadeOut) : 0,
            );
            const opening = clamp(
              window.scrollY /
                Math.max(1, chapter.height - window.innerHeight * 0.49),
            );
            const phase = reduced
              ? 0
              : chapter.id === "about"
                ? 1 + local
                : chapter.id === "hero"
                  ? opening
                  : local;
            motion.current.phase = phase;
            const hero = chapter.id === "hero";
            const travel = reduced
              ? 0
              : hero
                ? clamp(window.scrollY / chapter.height)
                : local;
            const scale = reduced
              ? 1
              : current === "horizon"
                ? 1.1 + travel * 0.23
                : hero
                  ? 1 + travel * 0.12
                  : current === "earth"
                    ? 1.12 + travel * 0.13
                    : 0.82 + travel * 0.25;
            element.style.transform = `translate3d(${travel * 2}%, ${travel * -5}%, 0) scale(${scale})`;
            if (current && enableCanvas) motion.current.draw?.();
          };
          const pointer = (event: PointerEvent) => {
            if (current !== "moon" || reduced || event.pointerType !== "mouse")
              return;
            motion.current.pointer = event.clientX / window.innerWidth - 0.5;
            motion.current.draw?.();
          };
          measure();
          const trigger = ScrollTrigger.create({
            start: 0,
            end: "max",
            onUpdate: update,
            onRefresh: () => {
              measure();
              update();
            },
          });
          update();
          window.addEventListener("pointermove", pointer, { passive: true });
          document.addEventListener("visibilitychange", update);
          return () => {
            trigger.kill();
            window.removeEventListener("pointermove", pointer);
            document.removeEventListener("visibilitychange", update);
            element.style.removeProperty("opacity");
            element.style.removeProperty("transform");
            setLive(false);
            setReady(null);
            setShot("earth");
          };
        },
      );
      return () => settings.revert();
    });
    return () => media.revert();
  }, []);

  return (
    <div className="space-environment" aria-hidden="true">
      <div className="orbital-field" ref={stage} data-shot={shot}>
        <div className="ephemeris-orbit orbit-near">
          <i />
        </div>
        <div className="ephemeris-orbit orbit-far" />
        <div
          className="celestial-poster"
          style={{ opacity: live && ready === shot ? 0 : 1 }}
        />
        {live && (
          <JourneyCanvas
            shot={shot}
            motion={motion}
            onDraw={registerDraw}
            onReady={setReady}
          />
        )}
      </div>
    </div>
  );
}
