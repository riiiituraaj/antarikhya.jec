"use client";

import Lenis from "lenis";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        smoothWheel: true,
        lerp: 0.17,
        prevent: (node) =>
          node.closest("dialog[open], .mobile-nav, .planet-viewport, .spacecraft") !==
          null,
      });
      const tick = (time: number) => lenis.raf(time * 1000);
      const layout = new ResizeObserver(() => ScrollTrigger.refresh(true));
      layout.observe(document.body);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      return () => {
        layout.disconnect();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => media.revert();
  }, []);
  return children;
}
