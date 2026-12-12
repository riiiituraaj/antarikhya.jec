import { useState } from "react";
import { solarBodies, names, type Solar } from "../scene";
import { Seasons, Phase } from "./Diagrams";
import { facts, AU } from "./measurements";
import { position, point, orbit, rad, lightSeconds } from "./physics";
export const lessons = [
  "Why planets orbit",
  "Kepler’s laws",
  "Why seasons happen",
  "Day and night",
  "Lunar phases",
  "Eclipses",
  "Apparent retrograde motion",
  "Solar System scale",
  "Families of planets",
  "Planetary years",
];
function OrbitDemo({ kepler }: { kepler: boolean }) {
  const [step, set] = useState(0);
  const o = { ...orbit("mercury", 0), w: 0, i: 0, node: 0 };
  const coord = (i: number) => {
    const [x, y] = point(o, (2 * Math.PI * i) / 100);
    return [166 + x * 282, 122 - y * 282];
  };
  const area = (t: number) =>
    "166,122 " +
    Array.from({ length: 11 }, (_, i) => coord(t + i).join(",")).join(" ");
  const [x, y] = coord(step),
    [nx, ny] = coord(step + 0.1);
  return (
    <>
      <svg
        viewBox="0 0 300 244"
        role="img"
        aria-label="Mercury’s orbit with the Sun at a focus"
      >
        <polyline
          points={Array.from({ length: 101 }, (_, i) =>
            coord(i).join(","),
          ).join(" ")}
          stroke="#71879c"
          fill="none"
        />
        {kepler &&
          [step, step + 50].map((t, i) => (
            <polygon
              key={t}
              points={area(t)}
              fill={i ? "#f4b46077" : "#98dbee77"}
            />
          ))}
        <circle cx="166" cy="122" r="7" fill="#ffd287" />
        <circle cx={x} cy={y} r="5" fill="white" />
        {!kepler && (
          <>
            <path d={`M${x} ${y}L166 122`} stroke="#ffc873" />
            <path
              d={`M${x} ${y}l${(nx - x) * 55} ${(ny - y) * 55}`}
              stroke="#8eeaf7"
              strokeWidth="2"
            />
          </>
        )}
      </svg>
      <label>
        Mercury year · {step}%
        <input
          type="range"
          min="0"
          max="100"
          value={step}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <p>
        {kepler
          ? "The Sun is at one focus of the ellipse. Each wedge spans a tenth of a year. Their areas match because angular momentum is conserved. Notice the longer arc near perihelion. For negligible planet mass around one Sun, P² ≈ a³ in years and AU."
          : "Blue shows the direction of motion if gravity disappeared. Gold points toward the Sun. Inertia carries Mercury forward while gravity keeps turning its velocity. An orbit is continuous free fall."}
      </p>
    </>
  );
}
function Retro() {
  const [d, set] = useState(0);
  const longitude = (t: number) => {
    const m = position("mars", t),
      e = position("earth", t);
    return Math.atan2(m[1] - e[1], m[0] - e[0]) / rad;
  };
  const delta = (a: number) => ((a + 540) % 360) - 180;
  return (
    <>
      <svg
        viewBox="0 0 300 130"
        aria-label="Mars longitude against time from Earth"
        role="img"
      >
        <polyline
          points={Array.from({ length: 201 }, (_, i) =>
            [
              10 + i * 1.4,
              64 - delta(longitude(i + 430) - longitude(530)) * 0.95,
            ].join(","),
          ).join(" ")}
          stroke="#ffbc91"
          fill="none"
        />
        <path d={`M${(d + 100) * 1.4 + 10} 0v130`} stroke="white" />
      </svg>
      <label>
        Mars seen from Earth · day {d}
        <input
          type="range"
          min="-100"
          max="100"
          value={d}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <p>
        {delta(longitude(d + 531) - longitude(d + 530)).toFixed(2)}° per day.
        Follow the slope of the line. When faster-moving Earth passes Mars, its
        projected motion against the stars briefly reverses. Both orbits still
        run forward. Retrograde spin describes a body turning on its own axis.
      </p>
    </>
  );
}
export function Lesson({ index }: { index: number }) {
  const [value, set] = useState(1);
  if (index < 2) return <OrbitDemo kepler={index === 1} />;
  if (index === 2)
    return (
      <>
        <Seasons id="earth" />
        <p>
          As one hemisphere tips toward the Sun, days lengthen and sunlight hits
          more directly. The opposite hemisphere has winter at the very same
          distance.
        </p>
      </>
    );
  if (index === 4 || index === 5) return <Phase eclipse={index === 5} />;
  if (index === 6) return <Retro />;
  const ids = solarBodies.filter((id) => id !== "moon" && id !== "sun");
  if (index === 8)
    return (
      <>
        {(["earth", "jupiter", "neptune"] as Solar[]).map((id) => (
          <details key={id}>
            <summary>{names[id]}</summary>
            <p>
              {id === "earth"
                ? "Terrestrial · rock and metal with a solid surface"
                : id === "jupiter"
                  ? "Gas giant · mostly hydrogen and helium around a heavy interior"
                  : "Ice giant · larger proportion of volatile compounds and heavy elements"}
              . Mean density {facts[id].density} g/cm³.
            </p>
          </details>
        ))}
        <p>
          Open each example and compare density. Can a more massive planet have
          a lower density?
        </p>
      </>
    );
  if (index === 3)
    return (
      <>
        <figure className="dayGlobe">
          <div
            className="globe"
            style={{
              backgroundImage: "url(/odyssey/atlas/earth-256.webp)",
              backgroundPositionX: (value * 100) / 12 + "%",
            }}
          />
        </figure>
        <label>
          Solar hours · {value}
          <input
            type="range"
            min="0"
            max="24"
            value={value}
            onChange={(e) => set(+e.target.value)}
          />
        </label>
        <p>
          Follow a continent across the terminator into darkness. Earth spins
          once relative to the stars in about 23 h 56 min. Its orbit changes the
          direction of the Sun slightly, adding about four minutes to a mean
          solar day.
        </p>
      </>
    );
  return (
    <>
      <label>
        {index === 7 ? "Distance in AU" : "Earth years"} · {value}
        <input
          type="range"
          min="1"
          max={index === 7 ? 30 : 165}
          value={value}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      {index === 7 ? (
        <p>
          {(value * AU).toLocaleString("en-US")} km ·{" "}
          {(lightSeconds(value * AU) / 60).toFixed(1)} light minutes. One AU is
          about the Sun–Earth distance, roughly{" "}
          {(AU / facts.earth.radius / 2).toFixed(0)} Earth diameters. Try linear
          distances and switch off name markers.
        </p>
      ) : (
        <dl>
          {ids.map((id) => (
            <div className="row" key={id}>
              <dt>{names[id]}</dt>
              <dd>
                {((value * 365.25) / facts[id].orbit![3]).toFixed(3)} orbits
              </dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}
