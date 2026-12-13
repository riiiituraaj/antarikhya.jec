import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Rewind,
  FastForward,
  RotateCcw,
  Settings2,
  BookOpen,
  Minus,
  Plus,
  Maximize2,
  X,
} from "lucide-react";
import { names, solarBodies, type Solar } from "../scene";
import { AU } from "./measurements";
import {
  position,
  distance,
  lightSeconds,
  days,
  Clock,
  DAY,
  MIN,
  MAX,
  J2000,
} from "./physics";
import {
  makeSystem,
  overlays,
  type CameraMode,
  type Opts,
  type Layer,
} from "./orrery";
import { Picker } from "./Discover";
import { Lesson, lessons } from "./Lessons";
const rates: [number, string][] = [
  [1 / 86400, "Real time"],
  [1 / 24, "1 h/s"],
  [1, "1 d/s"],
  [7, "1 wk/s"],
  [30, "30 d/s"],
  [365.25, "1 yr/s"],
  [3652.5, "10 yr/s"],
  [36525, "100 yr/s"],
];
const iso = (ms: number) => new Date(ms).toISOString();
export default function Simulator({
  id,
  choose,
  clock,
  inspect,
  quiet,
  reduce,
  live,
  leaving,
}: {
  leaving: boolean;
  id: Solar;
  choose: (id: Solar) => void;
  clock: Clock;
  inspect: (type: "Explore" | "Discover" | "Compare") => void;
  quiet: boolean;
  reduce: boolean;
  live: boolean;
}) {
  const host = useRef<HTMLDivElement>(null),
    engine = useRef<ReturnType<typeof makeSystem> | null>(null);
  const [time, setTime] = useState(clock.epoch),
    [playing, setPlaying] = useState(clock.playing),
    [dir, setDir] = useState(clock.direction),
    [rate, setRate] = useState(clock.rate);
  const [panel, open] = useState(""),
    [lesson, setLesson] = useState(0),
    [linear, setLinear] = useState(false),
    [camera, view] = useState<CameraMode>("Overview"),
    [quality, setQuality] = useState(0),
    [layers, setLayers] = useState<Layer[]>(["Orbits", "Names", "Moon orbit"]),
    [other, setOther] = useState<Solar>(id === "sun" ? "earth" : "sun"),
    [error, setError] = useState("");
  const [options] = useState<Opts>(() => ({
    clock,
    camera,
    id,
    linear,
    other,
    quality,
    layers,
    reduce,
    select: choose,
  }));
  function select(next: Solar) {
    choose(next);
    view("Track");
    if (other === next) setOther(next === "sun" ? "earth" : "sun");
  }
  useEffect(() => {
    Object.assign(options, {
      camera: leaving ? "Track" : camera,
      id,
      other,
      quality,
      layers,
      linear,
      reduce,
      select,
    });
    engine.current?.refresh();
  });
  // OrbitControls removes its keyboard listener from canvas.getRootNode().
  // Dispose before React detaches the host so the root is still the document.
  useLayoutEffect(() => {
    if (!live) return;
    const system = makeSystem(host.current!, options);
    engine.current = system;
    return () => {
      system.dispose();
      engine.current = null;
    };
  }, [options, live]);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      const now = performance.now();
      const next = clock.read(now);
      if (
        (next === MAX && clock.direction > 0) ||
        (next === MIN && clock.direction < 0)
      )
        clock.change(now, { playing: false });
      setTime(next);
      setPlaying(clock.playing);
    }, 125);
    return () => clearInterval(timer);
  }, [clock, playing]);
  useEffect(() => {
    return () => clock.change(performance.now(), { playing: false });
  }, [clock]);
  function change(patch: Parameters<Clock["change"]>[1]) {
    clock.change(performance.now(), patch);
    setTime(clock.epoch);
    setPlaying(clock.playing);
    setRate(clock.rate);
    setDir(clock.direction);
    engine.current?.refresh();
  }
  function seek(ms: number) {
    if (ms < MIN || ms > MAX || !Number.isFinite(ms)) {
      setError("Choose a date from 1800 through 2050.");
      return;
    }
    setError("");
    change({ playing: false });
    clock.seek(ms, performance.now());
    setTime(ms);
    engine.current?.refresh();
  }
  function step(n: number) {
    seek(Math.min(MAX, Math.max(MIN, clock.read(performance.now()) + n * DAY)));
  }
  const d = days(time),
    gap = distance(position(id, d), position(other, d)),
    km = gap * AU;
  const toggle = (name: string) => open(panel === name ? "" : name);
  return (
    <div className={"sim" + (leaving ? " returning" : "")} data-ui="">
      <div
        className="system"
        ref={host}
        aria-label="Orrery. Drag to orbit, right drag to pan, pinch or scroll to zoom."
      />
      {!live && (
        <div className="staticSystem">
          <p>Planar view · Moon grouped with Earth</p>
          <svg
            viewBox="-22 -22 44 44"
            role="img"
            aria-label="Heliocentric positions projected on the ecliptic"
          >
            {solarBodies
              .filter((b) => b !== "moon")
              .map((b, i) => {
                const [x, y] = position(b, d),
                  a = Math.atan2(y, x),
                  r = i * 2.3;
                return (
                  <g key={b}>
                    <circle
                      fill="none"
                      stroke="#6782a3"
                      strokeWidth=".04"
                      r={r}
                    />
                    <text
                      x={Math.cos(a) * r}
                      y={-Math.sin(a) * r}
                      fill={
                        id === b || (id === "moon" && b === "earth")
                          ? "#ffcc85"
                          : "white"
                      }
                      fontSize="1.28"
                      textAnchor="middle"
                    >
                      {b === "earth" ? "Earth + Moon" : names[b]}
                    </text>
                  </g>
                );
              })}
          </svg>
        </div>
      )}
      {!quiet && (
        <>
          <div className="flight row glass">
            <Picker label="Select simulated object" id={id} change={select} />
            {live && (
              <select
                aria-label="Camera"
                value={camera}
                onChange={(e) => view(e.target.value as CameraMode)}
              >
                {["Overview", "Top down", "Ecliptic", "Free", "Track"].map(
                  (c) => (
                    <option key={c}>{c}</option>
                  ),
                )}
              </select>
            )}
            <button
              aria-label="Simulation settings"
              aria-expanded={panel === "Settings"}
              onClick={() => toggle("Settings")}
            >
              <Settings2 />
            </button>
            <button
              aria-label="Lessons"
              aria-expanded={panel === "Lessons"}
              onClick={() => toggle("Lessons")}
            >
              <BookOpen />
            </button>
          </div>
          <div className="simActions">
            <button onClick={() => inspect("Explore")}>Inspect</button>
            <button onClick={() => inspect("Discover")}>Profile</button>
            <button onClick={() => inspect("Compare")}>Compare</button>
          </div>
          {live && (
            <div className="simZoom glass">
              <button
                aria-label="Zoom in"
                onClick={() => engine.current?.zoom(0.72)}
              >
                <Plus />
              </button>
              <button
                aria-label="Zoom out"
                onClick={() => engine.current?.zoom(1.38)}
              >
                <Minus />
              </button>
              <button
                aria-label="Return to overview"
                onClick={() => {
                  view("Overview");
                  engine.current?.reset();
                }}
              >
                <Maximize2 />
              </button>
            </div>
          )}
          {panel && (
            <aside className="science glass" aria-label={panel}>
              <div className="row">
                <h2>{panel}</h2>
                <button aria-label="Close panel" onClick={() => open("")}>
                  <X />
                </button>
              </div>
              {panel === "Lessons" ? (
                <>
                  <select
                    aria-label="Lesson"
                    value={lesson}
                    onChange={(e) => setLesson(+e.target.value)}
                  >
                    {lessons.map((l, i) => (
                      <option key={l} value={i}>
                        {i + 1} · {l}
                      </option>
                    ))}
                  </select>
                  <Lesson key={lesson} index={lesson} />
                </>
              ) : (
                <>
                  {live && (
                    <>
                      <label>
                        Scale
                        <select
                          aria-label="Scale"
                          value={+linear}
                          onChange={(e) => setLinear(!!+e.target.value)}
                        >
                          <option value="0">Educational</option>
                          <option value="1">True distance</option>
                        </select>
                      </label>
                      <p>
                        {linear
                          ? "Linear AU coordinates and radii. Dots mark unresolved worlds. Track to approach."
                          : "Orbit sizes are compressed and bodies enlarged independently. Dates and measurements use physical positions."}
                      </p>
                      <button
                        className="text-link"
                        onClick={() => inspect("Compare")}
                      >
                        True size comparison ↗
                      </button>
                      <label>
                        Detail
                        <select
                          value={quality}
                          onChange={(e) => setQuality(+e.target.value)}
                        >
                          <option value="0">Auto</option>
                          <option value=".75">Economy</option>
                          <option value="1.75">High</option>
                        </select>
                      </label>
                      <div className="checks">
                        {overlays.map((l) => (
                          <label key={l}>
                            <input
                              type="checkbox"
                              checked={layers.includes(l)}
                              onChange={() =>
                                setLayers(
                                  layers.includes(l)
                                    ? layers.filter((a) => a !== l)
                                    : [...layers, l],
                                )
                              }
                            />
                            {l}
                          </label>
                        ))}
                      </div>
                      <p>
                        Velocity shows heliocentric direction. Gold dots mark
                        perihelion and aphelion. Past path shows the previous
                        eighth of the selected orbit in gold, clipped at 1800.
                        The Moon’s path is relative to Earth. Tracking follows a
                        moving centre with a freely rotatable camera. Drag to
                        orbit, pinch to zoom or right-drag to pan in free view.
                      </p>
                    </>
                  )}
                  <h3>Measure separation</h3>
                  <div className="row">
                    <Picker label="Distance from" id={id} change={select} /> to{" "}
                    <Picker label="Distance to" id={other} change={setOther} />
                  </div>
                  <p>
                    {Math.round(km).toLocaleString("en-US")} km ·{" "}
                    {gap.toPrecision(5)} AU
                    <br />
                    {lightSeconds(km).toFixed(2)} s one-way light time
                  </p>
                  <details>
                    <summary>Model &amp; limits</summary>
                    <p>
                      JPL Keplerian elements and rates for 1800–2050. J2000
                      ecliptic, UTC treated as dynamical time. Approximate
                      Earth–Moon split and precessing lunar ellipse. Unsuitable
                      for navigation or eclipse prediction. Spin phases and pole
                      directions are illustrative. Giant spin rates are
                      representative. Solar illumination is directional in
                      effect with boosted ambient light. Venus uses a surface
                      illustration and Neptune has enhanced colour. Four
                      comparisons with Horizons gave three-dimensional errors up
                      to about 70,000 km for the inner planets and 4.4 million
                      km for the outer planets. Errors at other dates can be
                      larger.
                    </p>
                    <p>
                      One model year is 365.25 days. At high speeds, fast spin
                      textures are held steady to limit apparent reversal.
                      Orbital motion can also appear to reverse between frames.
                      Pause and step to inspect it.
                    </p>
                    <a
                      href="https://ssd.jpl.nasa.gov/planets/approx_pos.html"
                      target="_blank"
                      rel="noreferrer"
                    >
                      JPL model and errors ↗
                    </a>
                  </details>
                </>
              )}
            </aside>
          )}
          <div className="timeDock">
            <p>
              The Orrery · Kepler{" "}
              {live && linear
                ? "· Linear AU · dots are markers"
                : "· Compressed distances · enlarged worlds"}
            </p>
            <div className="glass">
              <div className="row dateRow">
                <input
                  key={Math.floor(time / DAY)}
                  aria-label="Simulation date"
                  type="date"
                  min="1800-01-01"
                  max="2050-12-31"
                  defaultValue={iso(time).slice(0, 10)}
                  onFocus={() => change({ playing: false })}
                  onBlur={(e) => {
                    if (e.currentTarget.value !== iso(time).slice(0, 10))
                      seek(e.currentTarget.valueAsNumber);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") e.currentTarget.blur();
                  }}
                  onChange={(e) => {
                    if (e.target.validity.valid && e.target.value)
                      seek(e.target.valueAsNumber);
                    else setError("Choose a date from 1800 through 2050.");
                  }}
                />
                <time>{iso(time).slice(11, 19)} UTC</time>
                <button onClick={() => seek(Date.now())}>Now</button>
              </div>
              <input
                className="scrubber"
                type="range"
                min={MIN}
                max={MAX}
                value={time}
                step={DAY / 24}
                onChange={(e) => seek(+e.target.value)}
                aria-label="Simulation timeline"
                aria-valuetext={iso(time)}
              />
              <div className="row playback">
                <button
                  aria-label={dir === 1 ? "Reverse" : "Forward"}
                  title="Change direction"
                  onClick={() => change({ direction: -dir })}
                >
                  {dir === 1 ? <Rewind /> : <FastForward />}
                </button>
                <button aria-label="Previous day" onClick={() => step(-1)}>
                  <SkipBack />
                </button>
                <button
                  aria-label={playing ? "Pause" : "Play"}
                  className="play"
                  onClick={() => change({ playing: !playing })}
                >
                  {playing ? <Pause /> : <Play />}
                </button>
                <button aria-label="Next day" onClick={() => step(1)}>
                  <SkipForward />
                </button>
                <select
                  aria-label="Time speed"
                  value={rate}
                  onChange={(e) => change({ rate: +e.target.value })}
                >
                  {rates.map(([speed, label]) => (
                    <option key={label} value={speed}>
                      {dir === 1 ? "→" : "←"} {label}
                    </option>
                  ))}
                </select>
                <button
                  aria-label="Reset time to J2000"
                  onClick={() => {
                    seek(J2000);
                    change({ direction: 1, rate: 1 });
                  }}
                >
                  <RotateCcw />
                </button>
              </div>
              {playing && rate >= 7 && (
                <small>Fast spins held steady · step for detail</small>
              )}
              {error && <div role="alert">{error}</div>}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
