import { useState } from "react";
import type { Body, Solar } from "../scene";
import { facts } from "./measurements";
import { profiles } from "./profiles";
import { rad } from "./physics";

export function Section({ id }: { id: Body }) {
  const [index, set] = useState(0),
    { layers } = profiles[id];
  const colours =
    id === "sun"
      ? ["#fff6bb", "#ffcf5c", "#ff944b", "#d96839"]
      : ["#ffdf9c", "#d8835c", "#6795aa", "#93c9dc"];
  return (
    <figure className="cut">
      <svg
        viewBox="0 0 280 184"
        aria-label="Schematic layers from the centre out"
        role="img"
      >
        {[...layers].reverse().map(([name], j) => {
          const i = layers.length - j - 1;
          return (
            <circle
              key={name}
              cx="140"
              cy="92"
              r={84 - (j * 64) / (layers.length - 1)}
              fill={id === "hole" && i === 0 ? "#000" : colours[i]}
              opacity={index === i ? 1 : 0.72}
              stroke={index === i ? "white" : "#101623"}
              onClick={() => set(i)}
              style={{ cursor: "pointer" }}
            />
          );
        })}
        <path d="M140 92L230 34V150Z" fill="#06101dee" />
        <path d="M140 92L230 34M140 92L230 150" stroke="#e7c99d" fill="none" />
      </svg>
      <figcaption>
        Schematic ·{" "}
        {id === "hole"
          ? "light paths and matter outside the horizon"
          : "model-dependent boundaries"}{" "}
        · sizes illustrative
      </figcaption>
      <div className="choices">
        {layers.map(([name], i) => (
          <button aria-pressed={index === i} key={name} onClick={() => set(i)}>
            {name}
          </button>
        ))}
      </div>
      <p>{layers[index][1]}</p>
    </figure>
  );
}
export function Phase({ eclipse = false }: { eclipse?: boolean }) {
  const [angle, set] = useState(90),
    a = angle * rad,
    c = Math.cos(a),
    s = Math.sin(a);
  const x = 130 + 65 * c,
    y = 84 - 65 * s;
  return (
    <figure>
      <svg
        role="img"
        aria-label="Illumination from the right, overhead and Earth views"
        viewBox="0 0 330 175"
      >
        <circle
          cx="130"
          cy="84"
          r="65"
          stroke="#547085"
          fill="none"
          strokeDasharray="3 4"
        />
        {[68, 84, 100].map((v) => (
          <path
            key={v}
            d={`M288 ${v}h-75l7 -4m-7 4l7 4`}
            fill="none"
            stroke="#ffc377"
          />
        ))}
        <circle cx="315" cy="84" r="24" fill="#ffc377" />
        {eclipse && <path d="M130 69L39 79V89L130 99Z" fill="#85433199" />}
        <circle cx="130" cy="84" r="15" fill="#163154" />
        <path d="M130 69a15 15 0 0 1 0 30Z" fill="#65abce" />
        <g transform={`translate(${x},${y})`}>
          <circle r="8" fill="#343b50" />
          <path d="M0 -8a8 8 0 0 1 0 16Z" fill="#eee3d1" />
        </g>
        <circle cx="30" cy="84" r="24" stroke="#7288a4" fill="#101725" />
        <path
          fill="#eee3d1"
          d={`M30 60a24 24 0 0 ${s >= 0 ? 1 : 0} 0 48 a${Math.abs(24 * c)} 24 0 0 ${s * c >= 0 ? 0 : 1} 0 -48`}
        />
        <g fill="currentColor" fontSize="11" textAnchor="middle">
          <text x="30" y="127">
            Seen
          </text>
          <text x="30" y="139">
            on Earth
          </text>
          <text x="130" y="113">
            Earth
          </text>
          <text x="305" y="127">
            Sun
          </text>
        </g>
      </svg>
      <label>
        Lunar angle · {angle}°
        <input
          type="range"
          min="0"
          max="360"
          step="1"
          value={angle}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <figcaption>
        {Math.round(50 * (1 - c))}% illuminated as seen from Earth, ignoring
        eclipses.{" "}
        {eclipse
          ? "Idealized alignment at a node. At 0° the Moon can block the Sun. At 180° Earth can shade the Moon. Most months a 5° orbital tilt carries it clear. This is never a prediction."
          : "At new Moon the lit side faces away. At full Moon we see the lit side. Earth’s shadow plays no role in ordinary phases."}
      </figcaption>
    </figure>
  );
}
export function Seasons({ id }: { id: Solar }) {
  const [year, set] = useState(0);
  const tilt = facts[id].tilt,
    lat = Math.asin(Math.sin(tilt * rad) * Math.sin(year * rad)) / rad;
  return (
    <figure>
      <svg
        role="img"
        aria-label="Projected spin axis and sunlight from left"
        viewBox="0 0 290 142"
      >
        <circle cx="180" cy="70" r="52" fill="#15243b" />
        <path d="M180 18a52 52 0 0 0 0 104Z" fill="#72a2c7" />
        <path d="M22 70H280" stroke="#fff6" strokeDasharray="4 4" />
        {[44, 70, 96].map((y) => (
          <path
            key={y}
            d={`M12 ${y}h94l-6 -4m6 4l-6 4`}
            stroke="#f9d396"
            fill="none"
          />
        ))}
        <g transform={`rotate(${-lat} 180 70)`}>
          <path d="M180 6V135M128 70H232" stroke="#fff" />
          <circle cx="180" cy="8" r="4" fill="#ffb858" />
        </g>
      </svg>
      <label>
        Seasonal longitude · {year}°
        <input
          type="range"
          min="0"
          max="360"
          value={year}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <figcaption>
        Sun overhead at {Math.abs(lat).toFixed(1)}° {lat >= 0 ? "N" : "S"}. This
        side view shows the tilt toward the light. The axis stays nearly fixed
        in space as the planet orbits.
      </figcaption>
    </figure>
  );
}
