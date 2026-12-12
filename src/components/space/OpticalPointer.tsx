"use client";

import { useEffect, useRef } from "react";

// Keep the system pointer for selection, editing, and precise hit testing.
export default function OpticalPointer() {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const cursor = ring.current;
    if (!cursor) return;
    let frame = 0,
      x = 0,
      y = 0;
    let magnet: HTMLElement | null = null;
    const clearMagnet = () => {
      magnet?.style.removeProperty("--pull-x");
      magnet?.style.removeProperty("--pull-y");
      magnet = null;
    };
    const hide = () => {
      cursor.hidden = true;
      clearMagnet();
    };
    const move = (e: PointerEvent) => {
      if (
        !media.matches ||
        e.pointerType !== "mouse" ||
        !(e.target instanceof Element) ||
        e.target.closest("input, textarea, dialog, [contenteditable]")
      ) {
        hide();
        return;
      }
      const link = e.target.closest<HTMLElement>("a, button");
      const drag = e.target.closest(
        ".planet-viewport canvas, .spacecraft canvas",
      );
      if (!link && !drag) {
        hide();
        return;
      }
      x = e.clientX;
      y = e.clientY;
      if (magnet !== link) clearMagnet();
      if (link?.matches(".action-link--primary, .nav-join")) {
        magnet = link;
        const r = link.getBoundingClientRect();
        link.style.setProperty(
          "--pull-x",
          ((x - r.left) / r.width) * 6 - 3 + "px",
        );
        link.style.setProperty(
          "--pull-y",
          ((y - r.top) / r.height) * 4 - 2 + "px",
        );
      }
      cursor.dataset.mode = drag ? "drag" : "link";
      cursor.hidden = false;
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          cursor.style.transform = `translate3d(${x}px,${y}px,0)`;
        });
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    document.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("blur", hide);
    media.addEventListener("change", hide);
    return () => {
      cancelAnimationFrame(frame);
      hide();
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.removeEventListener("scroll", hide);
      window.removeEventListener("blur", hide);
      media.removeEventListener("change", hide);
    };
  }, []);
  return (
    <div className="optical-pointer" ref={ring} hidden aria-hidden="true">
      <span />
    </div>
  );
}
