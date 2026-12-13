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

type GalleryCategory = "All" | "Moon" | "Night sky" | "Observations";
type GalleryFrame = {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
  alt: string;
};

const frames: GalleryFrame[] = [
  {
    id: "observers",
    title: "Observing together",
    caption: "Group session",
    category: "Observations",
    image: "/images/fromthelens/IMG_6952.JPG.jpeg",
    alt: "A group gathered around a telescope, silhouetted against the sky",
  },
  {
    id: "star-trails",
    title: "Star trails",
    caption: "Starlight",
    category: "Night sky",
    image: "/images/fromthelens/IMG_6917.JPG.jpeg",
    alt: "Thin diagonal trails of light across a blue night sky",
  },
  {
    id: "lunar-limb",
    title: "Lunar rim",
    caption: "Craters",
    category: "Moon",
    image: "/images/fromthelens/IMG_6914.JPG.jpeg",
    alt: "A close view of sunlit craters along the curved edge of the Moon",
  },
  {
    id: "crescent",
    title: "Crescent in blue",
    caption: "Lunar phases",
    category: "Moon",
    image: "/images/fromthelens/IMG_6953.JPG.jpeg",
    alt: "A blue-tinted crescent Moon with craters visible along the shadow line",
  },
  {
    id: "eyepiece",
    title: "At the eyepiece",
    caption: "Telescope",
    category: "Observations",
    image: "/images/fromthelens/IMG_6956.JPG.jpeg",
    alt: "An observer leaning over a telescope beside a sunlit building",
  },
];

const filters: GalleryCategory[] = [
  "All",
  "Moon",
  "Night sky",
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
              Lunar close-ups, star trails and moments at the telescope.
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

        <div
          className="gallery-grid"
          data-filtered={filter !== "All" || undefined}
          aria-live="polite"
        >
          {filtered.map((frame, index) => (
            <button
              className="gallery-card"
              type="button"
              key={frame.id}
              onClick={() => setActiveId(frame.id)}
              aria-label={`Open ${frame.title}: ${frame.caption}`}
            >
              <Image
                src={frame.image}
                alt={frame.alt}
                fill
                style={
                  frame.id === "crescent"
                    ? { objectPosition: "50% 83%" }
                    : undefined
                }
                sizes={
                  filter === "All" && (index === 1 || index === 2)
                    ? "(max-width: 600px) 90vw, (max-width: 860px) 45vw, (max-width: 1150px) 30vw, 22vw"
                    : "(max-width: 860px) 90vw, (max-width: 1150px) 60vw, 45vw"
                }
              />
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
            <div key={activeFrame.id} className="lightbox-image">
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
            <div className="lightbox-actions" hidden={filtered.length < 2}>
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
