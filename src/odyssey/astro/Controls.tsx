import Link from "next/link";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  X,
  Eye,
  EyeOff,
  Maximize,
  Minimize,
  Info,
  Plus,
  Minus,
  Orbit,
  RotateCw,
  Pause,
  Play,
  RefreshCw,
  ChevronDown,
} from "lucide-react";
import { earthHotspots } from "@/lib/earthHotspots";
import { names, bodies, type Body } from "../scene";
import type { Props } from "../Viewer";
import { profiles } from "./profiles";
import { facts } from "./measurements";
import { Clock } from "./physics";
import Discover from "./Discover";
import "./observatory.css";
const Simulator = dynamic(() => import("./Simulator"), { ssr: false });
type Mode = "Explore" | "Discover" | "Simulate";
function Atlas({
  id,
  choose,
  reduce,
}: {
  id: Body;
  choose: (b: Body) => void;
  reduce: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, left: 0, active: false, moved: false });
  useEffect(() => {
    const el = track.current!,
      item = el.querySelector<HTMLButtonElement>("[aria-pressed=true]")!;
    el.scrollTo({
      left: item.offsetLeft + item.offsetWidth / 2 - el.clientWidth / 2,
      behavior: reduce ? "instant" : "smooth",
    });
  }, [id, reduce]);
  return (
    <nav className="atlas glass" data-ui="" aria-label="Celestial atlas">
      <div
        ref={track}
        onPointerDown={(e) => {
          if (e.pointerType === "mouse")
            drag.current = {
              x: e.clientX,
              left: e.currentTarget.scrollLeft,
              active: true,
              moved: false,
            };
          else drag.current.moved = false;
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.active || !e.buttons) return;
          if (Math.abs(d.x - e.clientX) > 5) {
            d.moved = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            e.currentTarget.scrollLeft = d.left + d.x - e.clientX;
          }
        }}
        onPointerUp={() => (drag.current.active = false)}
        onPointerCancel={() => (drag.current.active = false)}
        onWheel={(e) => {
          if (Math.abs(e.deltaY) > Math.abs(e.deltaX))
            e.currentTarget.scrollLeft += e.deltaY;
        }}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          e.stopPropagation();
          const i =
            (bodies.indexOf(id) +
              (e.key === "ArrowRight" ? 1 : -1) +
              bodies.length) %
            bodies.length;
          choose(bodies[i]);
          e.currentTarget
            .querySelectorAll("button")
            [i].focus({ preventScroll: true });
        }}
      >
        {bodies.map((b) => (
          <button
            key={b}
            aria-label={names[b]}
            title={profiles[b].kind}
            aria-pressed={id === b}
            onClick={(e) => {
              if (!e.detail || !drag.current.moved) choose(b);
            }}
          >
            <i
              className={"globe " + b}
              style={{
                backgroundImage:
                  "url(" +
                  (b === "hole"
                    ? "/textures/sky/event-horizon.webp"
                    : "/odyssey/atlas/" + b + "-256.webp") +
                  ")",
              }}
            />
            {names[b]}
          </button>
        ))}
      </div>
      <label>
        <ChevronDown />
        <select
          aria-label="Select celestial object"
          value={id}
          onChange={(e) => choose(e.target.value as Body)}
        >
          {bodies.map((b) => (
            <option value={b} key={b}>
              {names[b]} · {profiles[b].kind}
            </option>
          ))}
        </select>
      </label>
    </nav>
  );
}
export default function Controls({
  body,
  standalone,
  live,
  choose,
  draw,
  reduce,
}: Props & { body: Body }) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("Explore"),
    [chapter, setChapter] = useState("Overview"),
    [quiet, hide] = useState(false),
    [info, show] = useState(false),
    [full, setFull] = useState(false),
    [spin, setSpin] = useState(1),
    [orbit, setOrbit] = useState(false),
    [axes, setAxes] = useState(false),
    [surface, setSurface] = useState(false),
    [rings, setRings] = useState(true),
    [phase, setPhase] = useState(0);
  const [returning, returnTo] = useState<Mode | "Compare" | null>(null);
  const [clock] = useState(() => new Clock(Date.now()));
  const exploring = mode === "Explore",
    sim = mode === "Simulate",
    read = mode === "Discover";
  function pick(b: Body) {
    if (b === body) return;
    choose(b);
    setChapter("Overview");
    setAxes(false);
    setSurface(false);
    setRings(true);
    setOrbit(false);
    setPhase(0);
  }
  function switchMode(m: Mode | "Compare") {
    if (mode === "Simulate" && m !== "Simulate" && !reduce) {
      returnTo(m);
      return;
    }
    returnTo(null);
    if (m === "Simulate" && body === "hole") pick("earth");
    setMode(m === "Compare" ? "Discover" : m);
    setChapter(m === "Compare" ? "Compare" : "Overview");
    show(false);
  }
  useEffect(() => {
    if (!returning) return;
    const timeout = setTimeout(() => {
      setMode(returning === "Compare" ? "Discover" : returning);
      setChapter(returning === "Compare" ? "Compare" : "Overview");
      returnTo(null);
    }, 850);
    return () => clearTimeout(timeout);
  }, [returning]);
  function act(kind: "rotate" | "reset" | "focus", x = 0, y = 0) {
    if (kind === "reset") {
      draw({ zoom: 1, phase: 0 });
      setPhase(0);
    }
    draw({ action: { kind, x, y } });
  }
  useEffect(() => {
    draw({
      reading: read && !quiet,
      simulation: sim && !returning,
      spin: reduce ? 0 : spin,
      orbit,
      axes: axes || (read && chapter === "Orbit & rotation"),
      surface,
      rings,
      phase,
    });
  }, [
    draw,
    read,
    sim,
    returning,
    spin,
    reduce,
    orbit,
    axes,
    chapter,
    surface,
    rings,
    quiet,
    phase,
  ]);
  useEffect(() => {
    const sync = () => setFull(!!document.fullscreenElement);
    sync();
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && quiet) {
        e.preventDefault();
        hide(false);
        return;
      }
      if (e.key === "Escape" && standalone) {
        router.push("/#observatory");
        return;
      }
      if (
        sim ||
        !live ||
        (e.target instanceof Element &&
          e.target.closest("select,input,.reader,.facts"))
      )
        return;
      if (e.key === "ArrowLeft") act("rotate", -0.25);
      else if (e.key === "ArrowRight") act("rotate", 0.25);
      else if (e.key === "ArrowUp") act("rotate", 0, -0.22);
      else if (e.key === "ArrowDown") act("rotate", 0, 0.22);
      else if (e.key === "+" || e.key === "=") draw({}, 1.15);
      else if (e.key === "-") draw({}, 1 / 1.15);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  const profile = profiles[body],
    solar = body === "hole" ? "earth" : body;
  return (
    <div className={"observatoryUI " + mode}>
      {sim && (
        <Simulator
          id={solar}
          choose={pick}
          leaving={!!returning}
          clock={clock}
          quiet={quiet}
          reduce={reduce}
          inspect={switchMode}
          live={live}
        />
      )}
      <div data-ui="" className={"viewer-top row" + (quiet ? " quiet" : "")}>
        {!quiet && (
          <>
            {standalone ? (
              <Link
                aria-label="Return to journey"
                className="glass cta"
                href="/#observatory"
              >
                <ArrowLeft />
                <span>Journey</span>
              </Link>
            ) : (
              <button
                className="glass cta"
                aria-label="Exit"
                onClick={() => choose(null)}
              >
                <X />
                <span>Exit</span>
              </button>
            )}
            <div
              className="modeTabs glass"
              role="group"
              aria-label="Observatory modes"
            >
              {(["Explore", "Discover", "Simulate"] as const).map((m) => (
                <button
                  key={m}
                  aria-pressed={mode === m}
                  onClick={() => switchMode(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          </>
        )}
        <div className="row">
          {!quiet && exploring && (
            <button
              aria-label="Information"
              aria-expanded={info}
              className="round glass"
              onClick={() => show(!info)}
            >
              <Info />
            </button>
          )}
          {!quiet && document.fullscreenEnabled && (
            <button
              className="round glass expandView"
              aria-label="Toggle fullscreen"
              onClick={() =>
                full
                  ? document.exitFullscreen()
                  : document.documentElement.requestFullscreen()
              }
            >
              {full ? <Minimize /> : <Maximize />}
            </button>
          )}
          <button
            className="round glass"
            aria-label={quiet ? "Show controls" : "Hide controls"}
            onClick={() => hide(!quiet)}
          >
            {quiet ? <Eye /> : <EyeOff />}
          </button>
        </div>
      </div>
      {!quiet && !sim && (
        <>
          <Atlas id={body} choose={pick} reduce={reduce} />
          {read && <Discover id={body} chapter={chapter} change={setChapter} />}
          {exploring && (
            <>
              <div className="caption" key={body} aria-live="polite">
                <small>{profile.kind}</small>
                <h1>{names[body]}</h1>
                <button
                  aria-label="Discover profile"
                  onClick={() => switchMode("Discover")}
                >
                  Discover ↗
                </button>
              </div>
              {info && (
                <aside data-ui="" className="facts glass">
                  <h2>{names[body]}</h2>
                  <p>{profile.intro}</p>
                  {body !== "hole" && (
                    <strong>
                      Mean radius · {facts[body].radius.toLocaleString("en-US")}{" "}
                      km
                    </strong>
                  )}
                  {body === "earth" && (
                    <details>
                      <summary>Earth landmarks</summary>
                      {earthHotspots.map((spot) => (
                        <button
                          key={spot.id}
                          disabled={!live}
                          onClick={() => {
                            act(
                              "focus",
                              (spot.lon * Math.PI) / 180,
                              (spot.lat * Math.PI) / 180,
                            );
                            show(false);
                          }}
                        >
                          {spot.title} · {spot.lat}°, {spot.lon}°
                        </button>
                      ))}
                    </details>
                  )}
                  <p>
                    Illustrative light, colour and spin speed.{" "}
                    {body === "hole"
                      ? "Artistic lensing model."
                      : profile.terrain}
                  </p>
                  <button onClick={() => switchMode("Discover")}>
                    Read profile and sources ↗
                  </button>
                </aside>
              )}
              <div data-ui="" className="tools">
                {live ? (
                  <>
                    <div className="minor">
                      {body === "moon" && (
                        <label>
                          Sun angle{" "}
                          <input
                            aria-label="Sun angle"
                            type="range"
                            min="-3.14"
                            max="3.14"
                            step=".01"
                            value={phase}
                            onChange={(e) => setPhase(+e.target.value)}
                          />
                        </label>
                      )}
                      {body === "venus" && (
                        <button
                          aria-pressed={surface}
                          onClick={() => setSurface(!surface)}
                        >
                          {surface
                            ? "Surface map · show clouds"
                            : "Cloud illustration · show terrain"}
                        </button>
                      )}
                      {body === "saturn" && (
                        <button
                          aria-pressed={rings}
                          onClick={() => setRings(!rings)}
                        >
                          Rings
                        </button>
                      )}
                      {body === "neptune" && <span>Enhanced blue</span>}
                      {body === "sun" && <span>Illustrative activity</span>}
                      {body !== "hole" && (
                        <button
                          aria-pressed={axes}
                          onClick={() => setAxes(!axes)}
                        >
                          Axis
                        </button>
                      )}
                      {!reduce && body !== "hole" && (
                        <select
                          aria-label="Rotation speed"
                          value={spin}
                          onChange={(e) => setSpin(+e.target.value)}
                        >
                          {[0, 0.5, 1, 2, 5].map((k) => (
                            <option key={k} value={k}>
                              {k ? k + "× spin" : "Spin off"}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                    <div className="glass toolset">
                      {body !== "hole" && (
                        <button
                          aria-label={
                            orbit
                              ? "Orbit · switch to rotate"
                              : "Rotate · switch to orbit"
                          }
                          aria-pressed={orbit}
                          onClick={() => setOrbit(!orbit)}
                        >
                          {orbit ? <Orbit /> : <RotateCw />}
                          <span>{orbit ? "Orbit" : "Rotate"}</span>
                        </button>
                      )}
                      {!reduce && body !== "hole" && (
                        <button
                          aria-label={
                            spin ? "Pause rotation" : "Start rotation"
                          }
                          onClick={() => setSpin(spin ? 0 : 1)}
                        >
                          {spin ? <Pause /> : <Play />}
                        </button>
                      )}
                      <button
                        aria-label="Turn left"
                        onClick={() => act("rotate", -0.25)}
                      >
                        <ArrowLeft />
                      </button>
                      <button
                        aria-label="Turn right"
                        onClick={() => act("rotate", 0.25)}
                      >
                        <ArrowRight />
                      </button>
                      <button
                        aria-label="Zoom out"
                        onClick={() => draw({}, 1 / 1.2)}
                      >
                        <Minus />
                      </button>
                      <button
                        aria-label="Zoom in"
                        onClick={() => draw({}, 1.2)}
                      >
                        <Plus />
                      </button>
                      <button
                        aria-label="Reset view"
                        onClick={() => act("reset")}
                      >
                        <RefreshCw />
                      </button>
                    </div>
                  </>
                ) : (
                  <p>Still view · {names[body]} · Open Discover to read</p>
                )}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
