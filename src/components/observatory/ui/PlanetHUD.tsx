"use client";

import { AnimatePresence, motion } from "framer-motion";

import { useObservatory } from "@/store/useObservatory";
import { useExplorer } from "@/store/useExplorer";

import { planetData } from "./PlanetData";
import PlanetTitle from "./PlanetTitle";
import PlanetStats from "./PlanetStats";
import ExploreButton from "./ExploreButton";

export default function PlanetHUD() {
  const selected = useObservatory((s) => s.selected);

  const exploring = useExplorer((s) => s.active);
  const exit = useExplorer((s) => s.exit);

  if (!selected) return null;

  const planet = planetData[selected];

  return (
    <AnimatePresence>
      <motion.div
        initial={{
          opacity: 0,
          x: 80,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        exit={{
          opacity: 0,
          x: 80,
        }}
        transition={{
          duration: 0.45,
        }}
        className="observatory-hud"
      >
        <PlanetTitle
          emoji={planet.emoji}
          title={planet.title}
          subtitle={planet.subtitle}
        />

        <PlanetStats
          stats={planet.stats}
        />

        {!exploring ? (
          <ExploreButton />
        ) : (
          <button
            onClick={exit}
            className="observatory-hud-exit"
          >
            ← Back to Observatory
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
