"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import {
  GlassFilter,
  GlassIconButton,
  GlassModal,
  GlassToolbar,
} from "@/components/glass/Glass";

type GalleryCategory = "All" | "Moon" | "Planets" | "Galaxies" | "Observations";
type GalleryFrame = {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
  kind: "photo" | "surface";
  alt: string;
};

const frames: GalleryFrame[] = [
  {
    id: "observers",
    title: "Observing together",
    caption: "Campus illustration",
    category: "Observations",
    image: "/images/about/observing-night.png",
    kind: "photo",
    alt: "Illustration of students gathered at a telescope under the Milky Way",
  },
  {
    id: "milky-way",
    title: "The Milky Way",
    caption: "Night-sky panorama",
    category: "Galaxies",
    image: "/textures/sky/milkyway.jpg",
    kind: "photo",
    alt: "A panoramic star field along the Milky Way",
  },
  {
    id: "lunar-surface",
    title: "Lunar surface",
    caption: "Lunar surface map",
    category: "Moon",
    image: "/textures/moon/moon_4k.webp",
    kind: "surface",
    alt: "The local high-resolution lunar surface map",
  },
  {
    id: "saturn-map",
    title: "Saturn",
    caption: "Local planetary texture",
    category: "Planets",
    image: "/textures/saturn/saturn.jpg",
    kind: "surface",
    alt: "A local texture map for Saturn",
  },
  {
    id: "earth-map",
    title: "Earth",
    caption: "Local daylight texture",
    category: "Planets",
    image: "/textures/earth/earth_day.jpg",
    kind: "surface",
    alt: "A local daylight texture map for Earth",
  },
  {
    id: "astro-night",
    title: "Astro Night",
    caption: "October 2026 · Event artwork",
    category: "Observations",
    image: "/images/events/astro-night.jpg",
    kind: "photo",
    alt: "A star-filled sky above the horizon",
  },
];

const filters: GalleryCategory[] = [
  "All",
  "Moon",
  "Planets",
  "Galaxies",
  "Observations",
];

export default function GalleryExperience() {
  const start = useRef(0);
  const [filter, setFilter] = useState<GalleryCategory>("All");
  const [activeId, setActiveId] = useState<string | null>(null);
  const filtered = useMemo(
    () =>
      frames.filter((frame) => filter === "All" || frame.category === filter),
    [filter],
  );
  const activeIndex = filtered.findIndex((frame) => frame.id === activeId);
  const activeFrame = activeIndex >= 0 ? filtered[activeIndex] : null;

  const moveLightbox = useCallback(
    (direction: number) => {
      if (!activeFrame) return;
      const next =
        (activeIndex + direction + filtered.length) % filtered.length;
      setActiveId(filtered[next].id);
    },
    [activeFrame, activeIndex, filtered],
  );

  useEffect(() => {
    if (!activeFrame) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") moveLightbox(1);
      if (event.key === "ArrowLeft") moveLightbox(-1);
      if (event.key === "Escape") setActiveId(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeFrame, moveLightbox]);

  return (
    <section
      className="chapter gallery-section"
      id="gallery"
      aria-labelledby="gallery-title"
    >
      <div className="section-shell">
        <div className="gallery-heading">
          <div>
            <p className="label">07 &nbsp; / &nbsp; The stellar archive</p>
            <h2 className="section-title" id="gallery-title">
              Through our lens.
            </h2>
            <p className="section-intro">
              Sky photography, illustrations and the planetary maps that power
              the observatory.
            </p>
          </div>
          <div className="gallery-controls">
            <GlassToolbar
              className="gallery-filter-bar"
              aria-label="Filter gallery images"
            >
              {filters.map((category) => (
                <GlassFilter
                  type="button"
                  key={category}
                  active={filter === category}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </GlassFilter>
              ))}
            </GlassToolbar>
            <span className="gallery-count">
              {String(filtered.length).padStart(2, "0")} /{" "}
              {String(frames.length).padStart(2, "0")} FRAMES
            </span>
          </div>
        </div>

        <div className="gallery-grid" aria-live="polite">
          {filtered.map((frame, index) => (
            <button
              className={`gallery-card gallery-card--${frame.id} gallery-card--${frame.kind}`}
              type="button"
              key={frame.id}
              onClick={() => setActiveId(frame.id)}
              aria-label={`Open ${frame.title}: ${frame.caption}`}
            >
              {frame.kind === "photo" ? (
                <Image
                  src={frame.image}
                  alt={frame.alt}
                  fill
                  sizes={
                    index === 0
                      ? "(max-width: 760px) 100vw, 55vw"
                      : "(max-width: 760px) 100vw, 25vw"
                  }
                />
              ) : (
                <Image
                  className="gallery-orb"
                  alt=""
                  width={420}
                  height={420}
                  sizes="(max-width: 760px) 42vw, 210px"
                  src={
                    frame.category === "Moon"
                      ? "/textures/moon/lunar-disc.webp"
                      : frame.id === "earth-map"
                        ? "/textures/earth/earth-disc.webp"
                        : "/textures/saturn/saturn-disc.webp"
                  }
                />
              )}
              <span className="gallery-card-wash" aria-hidden="true" />
              <span className="gallery-card-meta">
                <span>
                  <small>
                    {frame.category} / {frame.caption}
                  </small>
                  <strong>{frame.title}</strong>
                </span>
                <i>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </i>
              </span>
            </button>
          ))}
        </div>
      </div>

      <GlassModal
        open={Boolean(activeFrame)}
        onClose={() => setActiveId(null)}
        className="gallery-lightbox"
        ariaLabel="Celestial gallery image viewer"
      >
        {activeFrame && (
          <div
            className="lightbox-content"
            onTouchStart={(event) => {
              start.current = event.touches[0].clientX;
            }}
            onTouchEnd={(event) => {
              const delta = event.changedTouches[0].clientX - start.current;
              if (Math.abs(delta) > 55) moveLightbox(delta < 0 ? 1 : -1);
            }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setActiveId(null);
            }}
          >
            <div className="lightbox-topline">
              <span>ANTARIKHYA / {activeFrame.category.toUpperCase()}</span>
              <GlassIconButton
                type="button"
                aria-label="Close image viewer"
                onClick={() => setActiveId(null)}
              >
                <X size={18} aria-hidden="true" />
              </GlassIconButton>
            </div>
            <div
              key={activeFrame.id}
              className={`lightbox-image lightbox-image--${activeFrame.kind}`}
            >
              <Image
                src={activeFrame.image}
                alt={activeFrame.alt}
                fill
                sizes="90vw"
                preload
              />
            </div>
            <div className="lightbox-caption">
              <span>
                <strong>{activeFrame.title}</strong>
                <small>{activeFrame.caption}</small>
              </span>
              <span className="lightbox-counter">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(filtered.length).padStart(2, "0")}
              </span>
            </div>
            <div className="lightbox-actions">
              <GlassIconButton
                type="button"
                aria-label="Previous image"
                onClick={() => moveLightbox(-1)}
              >
                <ArrowLeft size={17} aria-hidden="true" />
              </GlassIconButton>
              <GlassIconButton
                type="button"
                aria-label="Next image"
                onClick={() => moveLightbox(1)}
              >
                <ArrowRight size={17} aria-hidden="true" />
              </GlassIconButton>
            </div>
          </div>
        )}
      </GlassModal>
    </section>
  );
}
