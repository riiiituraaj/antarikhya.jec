import { useState } from "react";
import { names, solarBodies, type Body, type Solar } from "../scene";
import { profiles } from "./profiles";
import { references, satellites } from "./references";
import { missions } from "./missions";
import {
  facts,
  giant,
  readings,
  verified,
  weight,
  ratio,
} from "./measurements";
import { Phase, Seasons, Section } from "./Diagrams";
export function Picker({
  id,
  label,
  change,
}: {
  id: Solar;
  label: string;
  change: (id: Solar) => void;
}) {
  return (
    <select
      aria-label={label}
      value={id}
      onChange={(e) => change(e.target.value as Solar)}
    >
      {solarBodies.map((i) => (
        <option key={i} value={i}>
          {names[i]}
        </option>
      ))}
    </select>
  );
}
function Notes() {
  return (
    <p className="fine">
      Distances and periods refer to the Sun for planets and Earth for the Moon.
      Near and far are perihelion and aphelion, or perigee and apogee.
      Inclinations use the ecliptic. Giant planets have no solid surface.
      Gravity uses an equatorial reference near 1 bar, temperatures represent
      the upper atmosphere and spins are representative. Solar temperature is
      effective, spin is a low-latitude reference and tilt is to the ecliptic.
      Values are rounded. Moon counts follow JPL on {verified}.
    </p>
  );
}
function Units({ alt, toggle }: { alt: boolean; toggle: () => void }) {
  return (
    <button className="text-link" onClick={toggle}>
      Show {alt ? "km · kg · °C · days" : "miles · Earth masses · K · years"}
    </button>
  );
}
export function Comparison({ first }: { first: Solar }) {
  const [a, setA] = useState(first),
    [b, setB] = useState<Solar>(first === "earth" ? "jupiter" : "earth"),
    [mass, setMass] = useState("60"),
    [alt, toggle] = useState(false),
    [zoom, setZoom] = useState(1);
  const max = Math.max(facts[a].radius, facts[b].radius);
  const A = readings(a, alt),
    B = readings(b, alt);
  return (
    <div>
      <div className="row">
        <Picker id={a} label="First world" change={setA} />
        <span>and</span>
        <Picker id={b} label="Second world" change={setB} />
      </div>
      <figure className="sizes">
        <div style={{ width: zoom * 100 + "%" }}>
          {[a, b].map((id, i) => (
            <div key={i}>
              <div
                className="globe"
                style={{
                  width: ratio(facts[id].radius, max) * 91 + "%",
                  backgroundImage: "url(/odyssey/atlas/" + id + "-256.webp)",
                }}
              />
            </div>
          ))}
        </div>
      </figure>
      <label>
        Scale ×{zoom}
        <input
          aria-label="Comparison magnification"
          type="range"
          max="12"
          min="1"
          value={zoom}
          onChange={(e) => setZoom(+e.target.value)}
        />
      </label>
      <p>
        Linear mean radii, arranged side by side. {names[a]} measures{" "}
        {ratio(facts[a].radius, facts[b].radius).toPrecision(4)} times the
        diameter of {names[b]}. Increase scale and scroll to inspect small
        discs.
      </p>
      <label>
        Mass in kg{" "}
        <input
          type="number"
          step="any"
          min="0"
          value={mass}
          onChange={(e) => setMass(e.target.value)}
        />
      </label>
      <p>
        Mass stays constant. Weight is a force, F = mg. Gravity is quoted at the
        reference level for stars and gas envelopes.
      </p>
      <Units alt={alt} toggle={() => toggle(!alt)} />
      <table>
        <thead>
          <tr>
            <th>Measure</th>
            <th>{names[a]}</th>
            <th>{names[b]}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Weight</th>
            {[a, b].map((id, i) => (
              <td key={i}>
                {mass && +mass >= 0
                  ? weight(+mass, facts[id].gravity).toLocaleString("en-US") +
                    " N"
                  : "—"}
              </td>
            ))}
          </tr>
          {Object.keys(A).map((k) => (
            <tr key={k}>
              <th>{k}</th>
              <td>{A[k as keyof typeof A]}</td>
              <td>{B[k as keyof typeof B]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Notes />
    </div>
  );
}
export default function Discover({
  id,
  chapter,
  change,
}: {
  id: Body;
  chapter: string;
  change: (s: string) => void;
}) {
  const [alt, setAlt] = useState(false);
  const p = profiles[id],
    hole = id === "hole";
  const chapters = hole
    ? [
        "Overview",
        "Formation",
        "Discovery",
        "Structure",
        "Accretion",
        "Lensing",
        "Relativity",
        "Gravitational waves",
        "Observatories",
        "Open questions",
        "Sources",
      ]
    : [
        "Overview",
        "Vital statistics",
        "Formation",
        "Discovery",
        "Structure",
        "Atmosphere",
        ...(id === "sun"
          ? ["Photosphere"]
          : [giant(id) ? "Below the clouds" : "Geology", "Orbit & rotation"]),
        ...(id === "moon"
          ? ["Lunar phases"]
          : id !== "sun"
            ? ["Moons & rings"]
            : []),
        "Exploration",
        "Habitability",
        "Open questions",
        "Sources",
        "Compare",
      ];
  const records = missions.filter((m) => m.bodies.includes(id));
  const text: Record<string, string> = {
    Formation: p.origin,
    Atmosphere: p.weather,
    Accretion: p.weather,
    Geology: p.terrain,
    "Below the clouds": p.terrain,
    Photosphere: p.terrain,
    Lensing: p.terrain,
    Relativity: p.motion,
    "Orbit & rotation": p.motion,
    "Moons & rings": p.companions,
    "Gravitational waves": p.companions,
    Habitability: p.life,
    "Open questions": p.question,
  };
  const active = chapters.includes(chapter) ? chapter : "Overview";
  const index = chapters.indexOf(active);
  return (
    <aside data-ui="" className="reader glass" aria-label="Discover">
      <div className="chapterBar row">
        <select
          aria-label="Chapter"
          value={active}
          onChange={(e) => change(e.target.value)}
        >
          {chapters.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <button
          aria-label="Previous chapter"
          onClick={() =>
            change(chapters[(index + chapters.length - 1) % chapters.length])
          }
        >
          ←
        </button>
        <button
          aria-label="Next chapter"
          onClick={() => change(chapters[(index + 1) % chapters.length])}
        >
          →
        </button>
      </div>
      <article key={id + active} tabIndex={0} aria-label={active}>
        <small>
          {p.kind} · {names[id]}
        </small>
        <h2>
          {active === "Overview"
            ? names[id]
            : active === "Compare"
              ? "Comparison lab"
              : active}
        </h2>
        {active === "Overview" && (
          <>
            <p>{p.intro}</p>
            {!hole && (
              <div className="quick">
                <strong>
                  {Math.round(facts[id].radius).toLocaleString("en-US")} km
                  <small>Mean radius</small>
                </strong>
                <strong>
                  {Math.abs(facts[id].spin * 24).toFixed(1)} h
                  <small>Sidereal spin</small>
                </strong>
              </div>
            )}
            <h3>Look closer</h3>
            <p>{p.surprise}</p>
            <div className="chapterLinks">
              {chapters.slice(1).map((c) => (
                <button onClick={() => change(c)} key={c}>
                  {c} ↗
                </button>
              ))}
            </div>
          </>
        )}
        {text[active] && <p>{text[active]}</p>}
        {active === "Formation" && !hole && id !== "sun" && (
          <details>
            <summary>The solar nebula</summary>
            <p>
              {profiles.sun.origin} Collisions built larger bodies through
              accretion. Close to the Sun, mainly metal and rock could condense.
              Farther out, ice helped cores grow while gas was still available.
            </p>
          </details>
        )}
        {active === "Discovery" &&
          p.history.map(([date, t]) => (
            <section key={date}>
              <strong>{date}</strong>
              <p>{t}</p>
            </section>
          ))}
        {active === "Structure" && <Section id={id} />}
        {active === "Relativity" && <p>{p.life}</p>}
        {active === "Lensing" && (
          <svg
            viewBox="0 0 300 110"
            role="img"
            aria-label="Schematic showing two bent light paths from one source around a mass to one observer."
          >
            <circle cx="150" cy="55" r="23" stroke="#e7c99d" />
            <path
              d="M14 55 Q150 -35 286 55 Q150 145 14 55"
              stroke="#abd3ff"
              fill="none"
            />
            <circle cx="14" cy="55" r="6" fill="#ffcb85" />
            <circle cx="286" cy="55" r="4" fill="white" />
          </svg>
        )}
        {active === "Lunar phases" && (
          <>
            <p>{p.motion}</p>
            <Phase />
          </>
        )}
        {active === "Orbit & rotation" && !hole && id !== "moon" && (
          <Seasons id={id} />
        )}
        {active === "Moons & rings" &&
          satellites[id]?.map(([name, r, a, who, detail]) => (
            <details key={name}>
              <summary>{name}</summary>
              <small>{who}</small>
              <p>
                Mean radius {r} km · orbital semimajor axis{" "}
                {a.toLocaleString("en-US")} km. {detail}
              </p>
            </details>
          ))}
        {active === "Vital statistics" && !hole && (
          <>
            <Units alt={alt} toggle={() => setAlt(!alt)} />
            <dl>
              {Object.entries(readings(id, alt))
                .filter(([, v]) => v !== "—")
                .map(([k, v]) => (
                  <div className="row" key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
            </dl>
            <Notes />
          </>
        )}
        {active === "Compare" && !hole && <Comparison first={id} />}
        {["Exploration", "Observatories"].includes(active) && (
          <>
            <p className="fine">
              Selected missions · records checked {verified}. Status reflects
              the linked agency pages. Dates follow mission records.
            </p>
            {records.map((m) => (
              <section key={m.name}>
                <h3>{m.name}</h3>
                <small>
                  {m.agency} · {m.status}
                </small>
                <p>
                  {m.launch} → {m.encounter}
                </p>
                <p>{m.result}</p>
                <a href={m.url} target="_blank" rel="noreferrer">
                  Mission record ↗
                </a>
              </section>
            ))}
          </>
        )}
        {active === "Sources" && (
          <>
            <p>
              References checked {verified}. The measurements table combines
              rounded catalogue values. Mission records give encounter dates and
              results.
            </p>
            {[
              ...references(id),
              ...records.map((m) => [
                new URL(m.url).hostname + " · " + m.name,
                m.url,
              ]),
            ].map(([label, url]) => (
              <section key={label}>
                <a href={url} target="_blank" rel="noreferrer">
                  {label} ↗
                </a>
              </section>
            ))}
          </>
        )}
        {active !== "Overview" && (
          <button className="text-link" onClick={() => change("Overview")}>
            ← Chapter index
          </button>
        )}
      </article>
    </aside>
  );
}
