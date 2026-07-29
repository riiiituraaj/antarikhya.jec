"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function useHeroAnimation() {
  useGSAP(() => {
    gsap.set(
      [
        ".hero-badge",
        ".hero-description",
        ".hero-buttons",
        ".hero-earth",
        ".scroll-indicator",
      ],
      {
        opacity: 0,
        y: 40,
      }
    );

    gsap.set(".hero-title span", {
      opacity: 0,
      y: 120,
    });

    gsap.set(".hero-stat-card", {
      opacity: 0,
      y: 40,
    });

    const tl = gsap.timeline({
      defaults: {
        ease: "power4.out",
      },
    });

    tl.to(".hero-badge", {
      opacity: 1,
      y: 0,
      duration: 0.6,
    })

      .to(
        ".hero-title span",
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 1,
        },
        "-=0.2"
      )

      .to(
        ".hero-description",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        "-=0.6"
      )

      .to(
        ".hero-buttons",
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
        },
        "-=0.5"
      )

      .to(
        ".hero-stat-card",
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.7,
        },
        "-=0.4"
      )

      .to(
        ".hero-earth",
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration: 1.5,
        },
        "-=0.8"
      )

      .to(
        ".scroll-indicator",
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
        },
        "-=0.7"
      );
  });
}