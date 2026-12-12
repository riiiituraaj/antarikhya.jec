"use client";

import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveals() {
  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(".hero-copy", {
        y: -32,
        opacity: 0.14,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "22% top",
          end: "85% top",
          scrub: true,
        },
      });
      gsap.utils
        .toArray<HTMLElement>(
          ".section-heading, .about-photo, .timeline-list, .gallery-heading, .horizon-section .section-title",
        )
        .forEach((element) => {
          gsap.from(element, {
            y: 16,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 92%", once: true },
          });
        });
    });
    return () => motion.revert();
  }, []);
  return null;
}
