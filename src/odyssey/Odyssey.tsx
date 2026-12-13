"use client";
import { getImageProps } from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Equal,
  Telescope,
  X,
  AudioLines,
  Globe2,
  Pause,
  Play,
  MoveHorizontal,
} from "lucide-react";
import ForumMark from "@/components/layout/ForumMark";
import { GlassModal } from "@/components/glass/Glass";
import { chapters, markers, clamp, type Body, type Settings } from "./scene";
import { direct } from "./director";
import Viewer from "./Viewer";
import Wordmark from "./Wordmark";

const { props: desktopLogo } = getImageProps({
  src: "/logos/antarikhya_logo_long.PNG",
  width: 204,
  height: 68,
  alt: "",
});

function useSound() {
  const [enabled, setEnabled] = useState(false);
  const context = useRef<AudioContext | null>(null);
  useEffect(
    () => () => {
      context.current?.close();
    },
    [],
  );
  function toggle() {
    if (context.current) {
      context.current.close();
      context.current = null;
      setEnabled(false);
      return;
    }
    const ctx = new AudioContext();
    context.current = ctx;
    const volume = ctx.createGain();
    volume.gain.value = 0;
    volume.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 1.5);
    volume.connect(ctx.destination);
    for (const [i, hz] of [82.4, 123.47, 164.81, 246.94, 329.63].entries()) {
      const tone = ctx.createOscillator(),
        gain = ctx.createGain(),
        wave = ctx.createOscillator(),
        depth = ctx.createGain();
      wave.frequency.value = 0.021 + i * 0.015;
      depth.gain.value = 0.33;
      wave.connect(depth).connect(gain.gain);
      gain.gain.value = 0.42;
      tone.frequency.value = hz;
      tone.connect(gain).connect(volume);
      tone.start();
      wave.start();
    }
    setEnabled(true);
  }
  return (
    <button
      aria-label="Ambient sound"
      className="sound"
      aria-pressed={enabled}
      onClick={toggle}
    >
      <span className="glass round">
        <AudioLines size={19} />
      </span>
      Sound {enabled ? "on" : "off"}
    </button>
  );
}
export default function Odyssey({
  children,
  initial,
}: {
  children?: ReactNode;
  initial?: Body;
}) {
  const sound = useSound();
  const [body, setBody] = useState<Body | null>(initial || null),
    [menu, setMenu] = useState(false),
    [reduce, setReduce] = useState(false),
    [live, setLive] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const settings = useRef<Settings>({
    body: initial || null,
    orbit: false,
    zoom: 1,
    phase: 0,
    reduce: false,
  });
  const engine = useRef<ReturnType<typeof direct> | null>(null);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      let reduced = media.matches;
      try {
        reduced ||= localStorage.getItem("odysseyMotion") === "reduce";
      } catch {}
      settings.current.reduce = reduced;
      setReduce(reduced);
    };
    sync();
    media.addEventListener("change", sync);
    let ready = false;
    engine.current = direct(
      canvas.current!,
      settings.current,
      !!initial,
      (v) => {
        if (ready !== v) {
          ready = v;
          setLive(v);
        }
      },
    );
    return () => {
      engine.current?.dispose();
      media.removeEventListener("change", sync);
    };
  }, [settings, initial]);
  useEffect(() => {
    document.documentElement.classList.toggle("reduced", reduce);
    settings.current.body = body;
    settings.current.reduce = reduce;
    engine.current?.request();
  }, [body, reduce, settings]);
  function select(next: Body | null) {
    if (!next)
      Object.assign(settings.current, {
        reading: false,
        simulation: false,
        spin: 1,
      });
    Object.assign(settings.current, {
      axes: false,
      rings: true,
      surface: false,
    });
    settings.current.zoom = 1;
    settings.current.orbit = false;
    settings.current.phase = 0;
    if (!next && document.fullscreenElement) document.exitFullscreen();
    if (initial && next)
      history.replaceState(history.state, "", "?body=" + next);
    setBody(next);
  }
  function toggle() {
    try {
      localStorage.setItem("odysseyMotion", !reduce ? "reduce" : "full");
    } catch {}
    setReduce(!reduce);
  }
  return (
    <div
      className="odyssey"
      data-live={live || undefined}
      data-view={body || undefined}
      onClick={(e) => {
        const target = (e.target as Element).closest<HTMLElement>(
          "[data-open]",
        );
        if (target) select(target.dataset.open as Body);
      }}
    >
      <canvas className="cosmos" ref={canvas} aria-hidden="true" />
      {!initial && (
        <>
          <a className="skip" href="#about">
            Skip to forum content
          </a>
          <header className="mast">
            <a aria-label="Antarikhya home" href="#hero" className="brand">
              <picture>
                <source
                  media="(width > 860px)"
                  srcSet={desktopLogo.srcSet}
                  width={desktopLogo.width}
                  height={desktopLogo.height}
                />
                <ForumMark loading="eager" />
              </picture>
            </a>
            <nav className="navdock glass" aria-label="Primary">
              {[0, 1, 3, 4, 6, 8].map((i) => (
                <a key={i} data-index={i} href={"#" + chapters[i][0]}>
                  {chapters[i][1]}
                </a>
              ))}
            </nav>
            <div className="access">
              <button className="glass cta" data-open="earth">
                <Telescope size={18} />
                Observatory
                <ArrowUpRight size={15} />
              </button>
              <button
                aria-label="Open menu"
                className="glass round"
                onClick={() => setMenu(true)}
              >
                <Equal />
              </button>
            </div>
          </header>
          <nav className="rail" aria-label="Chapters">
            {markers.map((i, n) => (
              <a
                key={i}
                href={"#" + chapters[i][0]}
                aria-label={chapters[i][1]}
              >
                <span>
                  {String(n + 1).padStart(2, "0")} / {chapters[i][1]}
                </span>
              </a>
            ))}
          </nav>
          <GlassModal
            open={menu}
            onClose={() => setMenu(false)}
            className="sheet glass"
            ariaLabel="Journey menu"
          >
            <div className="row">
              <span className="label">The Infinite Odyssey</span>
              <button
                className="round glass"
                aria-label="Close menu"
                onClick={() => setMenu(false)}
              >
                <X />
              </button>
            </div>
            <nav>
              {chapters.map(([id, name], i) => (
                <a key={id} href={"#" + id} onClick={() => setMenu(false)}>
                  <small>{String(i + 1).padStart(2, "0")}</small>
                  {name}
                </a>
              ))}
            </nav>
            <div className="row">
              <button
                className="glass cta"
                aria-pressed={reduce}
                onClick={toggle}
              >
                {reduce ? <Play /> : <Pause />}
                {reduce ? "Enable motion" : "Reduce motion"}
              </button>
              {sound}
            </div>
          </GlassModal>
          <main>
            <section className="opening" id="hero">
              <div className="identity">
                <div className="motto">
                  <i />
                  Beyond the Known.
                  <i />
                </div>
                <Wordmark />
                <p>Space Forum of Jorhat Engineering College</p>
              </div>
              <div className="hero-base">
                {sound}
                <a className="descend" href="#about">
                  Scroll to explore
                  <ArrowDown size={17} />
                </a>
                <button
                  aria-label="Explore Earth"
                  className="world"
                  data-open="earth"
                >
                  <span className="round glass">
                    <Globe2 size={20} />
                  </span>
                  <span>
                    Earth <ArrowUpRight size={13} />
                    <small>{live ? "Drag to rotate" : "Explore Earth"}</small>
                  </span>
                </button>
              </div>
            </section>
            {children}
          </main>
          <div className="reticle" aria-hidden="true" hidden>
            <MoveHorizontal size={16} />
          </div>
        </>
      )}
      <Viewer
        standalone={!!initial}
        body={body}
        live={live}
        reduce={reduce}
        choose={select}
        draw={(patch, factor) => {
          Object.assign(settings.current, patch);
          if (factor)
            settings.current.zoom = clamp(
              settings.current.zoom * factor,
              0.65,
              2.35,
            );
          engine.current?.request();
        }}
      />
    </div>
  );
}
