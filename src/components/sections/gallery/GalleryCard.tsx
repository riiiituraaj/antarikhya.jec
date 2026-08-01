"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { GalleryImage } from "./gallerydata";
import { ArrowUpRight } from "lucide-react";

interface GalleryCardProps {
  image: GalleryImage;
  index: number;
  onClick: () => void;
}

export default function GalleryCard({
  image,
  index,
  onClick,
}: GalleryCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-50, 50], [8, -8]), {
    stiffness: 180,
    damping: 18,
  });

  const rotateY = useSpring(useTransform(mouseX, [-50, 50], [-8, 8]), {
    stiffness: 180,
    damping: 18,
  });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  }

  function handleLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 80,
        scale: 0.9,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.7,
        delay: index * 0.06,
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className="group relative cursor-pointer overflow-hidden rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl"
    >
      {/* Image */}

      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={image.image}
          alt={image.title}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        {/* Glow */}

        <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
          <div className="absolute bottom-0 h-44 w-full bg-cyan-500/20 blur-3xl" />
        </div>

        {/* Category */}

        <div className="absolute left-4 top-4 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200 backdrop-blur-xl">
          {image.category}
        </div>

        {/* Caption */}

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <motion.div
            initial={false}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-white/10 bg-black/25 p-5 backdrop-blur-xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  {image.title}
                </h3>

                <p className="mt-1 text-sm text-slate-300">
                  {image.subtitle}
                </p>
              </div>

              <div className="rounded-xl bg-cyan-500/20 p-2 text-cyan-300">
                <ArrowUpRight size={18} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Border Glow */}

      <div className="pointer-events-none absolute inset-0 rounded-[28px] border border-cyan-400/0 transition-all duration-500 group-hover:border-cyan-400/50 group-hover:shadow-[0_0_60px_rgba(34,211,238,.25)]" />
    </motion.div>
  );
}