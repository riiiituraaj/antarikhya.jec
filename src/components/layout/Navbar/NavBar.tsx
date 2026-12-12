"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ForumMark from "../ForumMark";
import { GlassNavigation } from "@/components/glass/Glass";

const links = [
  ["Home", "hero"],
  ["About", "about"],
  ["Journey", "timeline"],
  ["Events", "events"],
  ["Observatory", "observatory"],
  ["Gallery", "gallery"],
  ["Team", "team"],
  ["Horizon", "horizon"],
] as const;

export default function Navbar() {
  const header = useRef<HTMLElement>(null);
  const list = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const sections = [
      ...document.querySelectorAll<HTMLElement>("main > section[id]"),
    ];
    let positions: number[] = [];
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const index = positions.findLastIndex(
        (top) => top <= y + innerHeight * 0.38,
      );
      setActive(sections[index]?.id ?? "hero");
      header.current?.toggleAttribute("data-compact", y > 60);
      const total = document.documentElement.scrollHeight - innerHeight;
      header.current?.style.setProperty(
        "--scroll-progress",
        String(total > 0 ? y / total : 0),
      );
    };
    const measure = () => {
      positions = sections.map(
        (section) => section.getBoundingClientRect().top + window.scrollY,
      );
      update();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(measure);
    sections.forEach((section) => resize.observe(section));
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    const nav = list.current;
    if (!nav) return;
    const align = () => {
      const link = nav.querySelector<HTMLElement>("[aria-current]");
      nav.style.setProperty("--active-width", (link?.offsetWidth ?? 0) + "px");
      nav.style.setProperty("--active-x", (link?.offsetLeft ?? 0) + "px");
    };
    align();
    const resize = new ResizeObserver(align);
    resize.observe(nav);
    for (const link of nav.children) resize.observe(link);
    return () => resize.disconnect();
  }, [active]);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 1081px)");
    const close = () => {
      if (desktop.matches) menu.current?.close();
    };
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <header className="site-header" ref={header}>
      <a className="skip-link" href="#about">
        Skip to forum content
      </a>
      <GlassNavigation className="nav-shell">
        <a className="nav-brand" href="#hero" aria-label="Antarikhya home">
          <ForumMark />
          <span className="nav-wordmark">
            <strong>Antarikhya</strong>
            <small>Space Forum · JEC</small>
          </span>
        </a>
        <nav ref={list} className="nav-links" aria-label="Main navigation">
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          className="nav-join"
          href="#join"
          aria-current={active === "join" ? "location" : undefined}
        >
          Join the forum <ArrowUpRight size={15} />
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => {
            menu.current?.showModal();
            setOpen(true);
          }}
        >
          <Menu size={20} />
        </button>
        <span className="reading-progress" aria-hidden="true" />
      </GlassNavigation>
      <dialog
        data-lenis-prevent=""
        className="chapter-menu"
        id="mobile-navigation"
        ref={menu}
        aria-label="Forum navigation"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === menu.current) menu.current?.close();
        }}
      >
        <div className="menu-sheet">
          <div className="menu-heading">
            <span>Explore Antarikhya</span>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => menu.current?.close()}
            >
              <X size={21} />
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {[...links, ["Join the forum", "join"]].map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                onClick={() => menu.current?.close()}
              >
                {label}
                <ArrowUpRight size={15} />
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
