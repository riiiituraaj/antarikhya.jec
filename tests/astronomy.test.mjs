import horizons from "./horizons.json" with { type: "json" };
import test from "node:test";
import assert from "node:assert/strict";
import {
  Clock,
  J2000,
  MIN,
  MAX,
  days,
  kepler,
  point,
  orbit,
  position,
  distance,
  spinAngle,
  lunarAngle,
  lightSeconds,
} from "../src/odyssey/astro/physics.ts";
import {
  facts,
  AU,
  miles,
  kelvin,
  ratio,
  weight,
} from "../src/odyssey/astro/measurements.ts";
import { bodies, chapters, positions, solarBodies } from "../src/odyssey/scene.ts";
import { profiles } from "../src/odyssey/astro/profiles.ts";
import { missions } from "../src/odyssey/astro/missions.ts";
const near = (a, b, eps = 1e-9) =>
  assert.ok(Math.abs(a - b) < eps, a + " vs " + b);
test("Events keeps Saturn and leads straight into the spacecraft chapter", () => {
  const ids = chapters.map(([id]) => id);
  assert.ok(!ids.includes("projects"));
  assert.deepEqual(ids.slice(4, 7), ["events", "observatory", "team"]);
  assert.ok(solarBodies.includes("saturn"));
  for (const aspect of [390 / 844, 768 / 1024, 1.6]) {
    // The director maps the new chapter 5 to the original keyframe 6.
    assert.ok(positions(4, aspect, 0, 0).saturn[2] > 0);
    assert.equal(positions(6, aspect, 0, 0).saturn[2], 0);
  }
});
test("Kepler residuals, wrapping, nearly parabolic and invalid cases", () => {
  for (const e of [0, 0.055, 0.206, 0.95, 0.999999])
    for (const m of [-20000, -Math.PI, -1, 0, 0.00001, 0.4, 2, 3.14, 4000]) {
      const E = kepler(m, e);
      near(E - e * Math.sin(E), Math.atan2(Math.sin(m), Math.cos(m)), 1e-12);
    }
  assert.throws(() => kepler(0, 1));
});
test("Circle, periapsis, apoapsis and rotation into ecliptic coordinates", () => {
  const o = { a: 2, e: 0, i: 0, node: 0, w: 0, m: 0 };
  near(point(o)[0], 2);
  near(point(o, Math.PI / 2)[1], 2);
  near(point({ ...o, i: Math.PI / 2 }, Math.PI / 2)[2], 2);
  near(point({ ...o, node: Math.PI / 2 })[1], 2);
  for (const id of solarBodies.slice(1)) {
    const a = orbit(id, 0);
    near(Math.hypot(...point(a, 0)), a.a * (1 - a.e));
    near(Math.hypot(...point(a, Math.PI)), a.a * (1 + a.e));
    if (id !== "moon")
      near(
        distance(position(id, 0), position(id, facts[id].orbit[3])) / a.a,
        0,
        0.01,
      );
  }
});
test("Physical units, ratios, force and light delay", () => {
  near(miles(1.609344), 1);
  near(kelvin(-273.15), 0);
  near(weight(60, facts.moon.gravity), 97.2);
  near(ratio(facts.jupiter.radius, facts.earth.radius), 10.97, 0.01);
  near(lightSeconds(AU), 499.004784, 0.00001);
  near(distance([0, 0, 0], [3, 4, 0]), 5);
});
test("Signed rotation and synchronous mean lunar spin", () => {
  for (const id of ["venus", "uranus"])
    assert.ok(spinAngle(0.1, facts[id].spin) < 0);
  near(Math.cos(lunarAngle(27.32166)), Math.cos(lunarAngle(0)));
  for (let d = -80; d < 80; d++) {
    const [x, y] = point(orbit("moon", d));
    assert.ok(Math.cos(lunarAngle(d) - Math.atan2(-y, -x)) > 0.99);
  }
});
test("Clock speed changes, deterministic rewind, pause, range and dates", () => {
  const c = new Clock(J2000);
  c.change(0, { playing: true, rate: 365.25 });
  const a = position("mars", 0);
  near(days(c.read(1000)), 365.25);
  c.change(1000, { direction: -1 });
  assert.deepEqual(position("mars", days(c.read(2000))), a);
  c.change(2000, { playing: false });
  assert.equal(c.read(90000), J2000);
  c.seek(Infinity, 0);
  assert.equal(c.read(0), J2000);
  c.seek(0 - 1e14, 0);
  assert.equal(c.read(0), MIN);
  c.seek(1e14, 0);
  assert.equal(c.read(0), MAX);
});
// Horizons geometric vectors at 12:00 TDB on 1 January, ecliptic J2000,
// AU-D from the Sun, barycentres 1–8 and Moon 301. See docs/observatory.md.
test("JPL Horizons samples, 3D errors in km (1900, 2000, 2025, 2050)", (t) => {
  for (const [id, series] of Object.entries(horizons)) {
    const errors = [1900, 2000, 2025, 2050].map((year, i) => {
      const d = days(Date.UTC(year, 0, 1, 12));
      const actual = id === "earth" ? point(orbit(id, d)) : position(id, d);
      return Math.round(distance(actual, series[i]) * AU);
    });
    t.diagnostic(id + " " + errors.join(" / "));
    // Regression tolerances for these four samples, not bounds on future predictions.
    // Mars's 2050 longitude residual alone accounts for about 69,000 km.
    const limit = {
      mercury: 3000,
      venus: 13000,
      earth: 5000,
      mars: 75000,
      jupiter: 1300000,
      saturn: 5000000,
      uranus: 1500000,
      neptune: 1300000,
      moon: 15000,
    };
    assert.ok(Math.max(...errors) < limit[id], id);
    assert.ok(
      errors[1] < (facts[id].orbit[0] > 500 ? 5e6 : 60000),
      id + " at J2000",
    );
  }
});
test("Every atlas entry has a complete profile and linked exploration records", () => {
  assert.equal(bodies.length, 11);
  assert.equal(solarBodies.includes("hole"), false);
  for (const id of bodies) {
    assert.ok(profiles[id].history.length >= 3);
    assert.ok(profiles[id].layers.length >= 3);
    assert.ok(
      missions.some((m) => m.bodies.includes(id) && m.url.startsWith("https:")),
    );
  }
});
