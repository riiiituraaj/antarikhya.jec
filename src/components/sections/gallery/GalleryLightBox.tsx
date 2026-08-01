"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { GalleryImage } from "./gallerydata";

interface GalleryLightboxProps {
  images: GalleryImage[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function GalleryLightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNext,
  onPrev,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    }

    window.addEventListener("keydown", handleKey);

    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, onNext, onPrev]);

  const image = images[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && image && (
        <motion.div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Close */}

          <button
            onClick={onClose}
            className="absolute right-8 top-8 rounded-full border border-white/10 bg-white/10 p-3 text-white backdrop-blur-xl transition hover:bg-white/20"
          >
            <X size={22} />
          </button>

          {/* Previous */}

          <button
            onClick={onPrev}
            className="absolute left-8 rounded-full border border-white/10 bg-white/10 p-4 text-white backdrop-blur-xl transition hover:bg-white/20"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Next */}

          <button
            onClick={onNext}
            className="absolute right-8 rounded-full border border-white/10 bg-white/10 p-4 text-white backdrop-blur-xl transition hover:bg-white/20"
          >
            <ChevronRight size={24} />
          </button>

          {/* Image */}

          <motion.div
            key={image.id}
            initial={{
              scale: 0.9,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            exit={{
              scale: 0.9,
              opacity: 0,
            }}
            transition={{
              duration: 0.35,
            }}
            className="relative h-[80vh] w-[90vw] max-w-6xl"
          >
            <Image
              src={image.image}
              alt={image.title}
              fill
              className="object-contain"
              priority
            />
          </motion.div>

          {/* Bottom Info */}

          <motion.div
            initial={{
              y: 30,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            className="absolute bottom-8 left-1/2 w-[90%] max-w-3xl -translate-x-1/2 rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl font-semibold text-white">
                  {image.title}
                </h2>

                <p className="mt-1 text-slate-300">
                  {image.subtitle}
                </p>
              </div>

              <div className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-medium text-cyan-300">
                {image.category}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between text-sm text-slate-400">
              <span>
                {currentIndex + 1} / {images.length}
              </span>

              <span>Use ← → or Esc</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}