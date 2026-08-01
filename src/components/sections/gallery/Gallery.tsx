"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import GalleryCard from "./GalleryCard";
import GalleryFilter from "./GalleryFilter";
import GalleryLightbox from "./GalleryLightBox";

import {
  categories,
  galleryImages,
  GalleryCategory,
} from "./gallerydata";

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");

  const [lightboxOpen, setLightboxOpen] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredImages = useMemo(() => {
    if (selectedCategory === "All") return galleryImages;

    return galleryImages.filter(
      (item) => item.category === selectedCategory
    );
  }, [selectedCategory]);

  function openLightbox(index: number) {
    setCurrentIndex(index);
    setLightboxOpen(true);
  }

  function closeLightbox() {
    setLightboxOpen(false);
  }

  function nextImage() {
    setCurrentIndex((prev) => (prev + 1) % filteredImages.length);
  }

  function prevImage() {
    setCurrentIndex(
      (prev) =>
        (prev - 1 + filteredImages.length) %
        filteredImages.length
    );
  }

  return (
    <section
      id="gallery"
      className="relative overflow-hidden py-32"
    >
      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[160px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-xs uppercase tracking-[0.35em] text-cyan-300">
            Gallery
          </span>

          <h2 className="mt-8 text-5xl font-black tracking-tight text-white md:text-6xl">
            Celestial Gallery
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Every photon carries a story.
            Discover galaxies, planets,
            observations and unforgettable nights beneath the stars.
          </p>
        </motion.div>

        {/* Filter */}

        <GalleryFilter
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {/* Masonry */}

        <motion.div
          layout
          className="columns-1 gap-6 space-y-6 md:columns-2 xl:columns-3"
        >
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="break-inside-avoid"
            >
              <GalleryCard
                image={image}
                index={index}
                onClick={() => openLightbox(index)}
              />
            </div>
          ))}
        </motion.div>
      </div>

      <GalleryLightbox
        images={filteredImages}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </section>
  );
}